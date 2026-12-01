const pdfParse = require('pdf-parse');
const { getGeminiClient } = require('../config/gemini');
const { getPineconeClient } = require('../config/pinecone');

/**
 * Extracts page-by-page text from a PDF buffer
 * @param {Buffer} pdfBuffer 
 * @returns {Promise<Array<{pageNumber: number, text: string}>>}
 */
const extractPdfPages = async (pdfBuffer) => {
  const pages = [];

  const options = {
    pagerender: function (pageData) {
      return pageData.getTextContent().then(function (textContent) {
        let lastY, text = '';
        for (let item of textContent.items) {
          if (lastY === item.transform[4] || !lastY) {
            text += ' ' + item.str;
          } else {
            text += '\n' + item.str;
          }
          lastY = item.transform[4];
        }
        
        const cleanText = text.replace(/\s+/g, ' ').trim();
        if (cleanText.length > 0) {
          pages.push({
            pageNumber: pageData.pageIndex + 1,
            text: cleanText
          });
        }
        return text;
      });
    }
  };

  await pdfParse(pdfBuffer, options);
  return pages;
};

/**
 * Splits page texts into overlapping chunks
 * @param {Array<{pageNumber: number, text: string}>} pages 
 * @param {number} chunkSize 
 * @param {number} overlap 
 * @returns {Array<{textChunk: string, pageNumber: number}>}
 */
const createChunks = (pages, chunkSize = 700, overlap = 100) => {
  const chunks = [];

  for (const page of pages) {
    const text = page.text;
    if (!text || text.trim().length === 0) continue;

    let start = 0;
    while (start < text.length) {
      const end = Math.min(start + chunkSize, text.length);
      const chunkText = text.substring(start, end).trim();

      if (chunkText.length > 10) {
        chunks.push({
          textChunk: chunkText,
          pageNumber: page.pageNumber
        });
      }

      if (end === text.length) break;
      start += (chunkSize - overlap);
    }
  }

  return chunks;
};

/**
 * Generates vector embedding using Gemini text-embedding-004
 * @param {string} text 
 * @returns {Promise<Array<number>>} 768-dimensional vector
 */
const generateEmbedding = async (text) => {
  const genAI = getGeminiClient();
  if (!genAI) {
    throw new Error('Gemini API client is not configured. Please check GEMINI_API_KEY in backend/.env');
  }

  const model = genAI.getGenerativeModel({ model: 'text-embedding-004' });
  const result = await model.embedContent(text);
  
  if (!result || !result.embedding || !result.embedding.values) {
    throw new Error('Failed to generate embedding from Gemini API');
  }

  return result.embedding.values;
};

/**
 * Upserts chunks & metadata into Pinecone Index
 * @param {Array<{textChunk: string, pageNumber: number}>} chunks 
 * @param {Object} metadata 
 * @param {string} manualId 
 */
const storeVectorsInPinecone = async (chunks, metadata, manualId) => {
  const pinecone = getPineconeClient();
  if (!pinecone) {
    console.warn('[RAG Service] Pinecone client is not configured. Skipping Pinecone storage.');
    return { storedCount: 0, pineconeActive: false };
  }

  const indexName = process.env.PINECONE_INDEX || 'voltfix-diagnostics';
  const index = pinecone.index(indexName);

  const vectors = [];
  
  // Generate embeddings and create vector objects
  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    const embeddingValues = await generateEmbedding(chunk.textChunk);

    const vectorId = `manual_${manualId}_p${chunk.pageNumber}_c${i}`;

    vectors.push({
      id: vectorId,
      values: embeddingValues,
      metadata: {
        manualId: String(manualId),
        brand: String(metadata.brand || ''),
        model: String(metadata.model || ''),
        manualName: String(metadata.manualName || ''),
        type: String(metadata.type || ''),
        pageNumber: Number(chunk.pageNumber),
        textChunk: String(chunk.textChunk)
      }
    });
  }

  // Batch upsert to Pinecone (in batches of 50)
  const batchSize = 50;
  for (let i = 0; i < vectors.length; i += batchSize) {
    const batch = vectors.slice(i, i + batchSize);
    await index.upsert(batch);
  }

  return { storedCount: vectors.length, pineconeActive: true };
};

/**
 * Searches Pinecone vector database for relevant manual chunks
 * @param {string} query 
 * @param {Object} filters { brand, model, type }
 * @param {number} topK 
 * @returns {Promise<Array<Object>>}
 */
const searchManualVectors = async (query, filters = {}, topK = 5) => {
  const pinecone = getPineconeClient();
  if (!pinecone) {
    throw new Error('Pinecone vector database is not configured. Check PINECONE_API_KEY in backend/.env');
  }

  const queryEmbedding = await generateEmbedding(query);
  const indexName = process.env.PINECONE_INDEX || 'voltfix-diagnostics';
  const index = pinecone.index(indexName);

  // Build metadata filter object if provided
  const pineconeFilter = {};
  if (filters.brand) pineconeFilter.brand = { $eq: filters.brand };
  if (filters.model) pineconeFilter.model = { $eq: filters.model };
  if (filters.type) pineconeFilter.type = { $eq: filters.type };

  const queryOptions = {
    vector: queryEmbedding,
    topK: Number(topK) || 5,
    includeMetadata: true
  };

  if (Object.keys(pineconeFilter).length > 0) {
    queryOptions.filter = pineconeFilter;
  }

  const queryResponse = await index.query(queryOptions);

  return (queryResponse.matches || []).map((match) => ({
    id: match.id,
    score: match.score,
    metadata: {
      brand: match.metadata?.brand,
      model: match.metadata?.model,
      manualName: match.metadata?.manualName,
      type: match.metadata?.type,
      pageNumber: match.metadata?.pageNumber,
      textChunk: match.metadata?.textChunk,
      manualId: match.metadata?.manualId
    }
  }));
};

/**
 * Deletes vectors belonging to a manual from Pinecone
 * @param {string} manualId 
 */
const deleteVectorsFromPinecone = async (manualId) => {
  const pinecone = getPineconeClient();
  if (!pinecone) {
    console.warn('[RAG Service] Pinecone client not configured. Skipping vector deletion.');
    return;
  }

  const indexName = process.env.PINECONE_INDEX || 'voltfix-diagnostics';
  const index = pinecone.index(indexName);

  try {
    await index.deleteMany({
      manualId: { $eq: String(manualId) }
    });
  } catch (error) {
    console.error(`[RAG Service] Error deleting vectors for manual ${manualId}:`, error.message);
  }
};

module.exports = {
  extractPdfPages,
  createChunks,
  generateEmbedding,
  storeVectorsInPinecone,
  searchManualVectors,
  deleteVectorsFromPinecone
};
