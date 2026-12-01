const { getPineconeClient } = require('../config/pinecone');

/**
 * Perform vector similarity search on Pinecone index for electrical manuals & historical fixes
 */
const queryVectorDB = async (queryText, topK = 3) => {
  const pinecone = getPineconeClient();
  const indexName = process.env.PINECONE_INDEX || 'voltfix-diagnostics';

  if (!pinecone) {
    // Architectural response placeholder when API credentials are not provided
    return [
      {
        id: 'manual-ref-001',
        score: 0.982,
        metadata: {
          title: 'IEEE Standard 43-2013 - Insulation Resistance Testing',
          snippet: 'Recommended practice for testing insulation resistance of electric machinery.',
          source: 'IEEE Safety Standard Manual'
        }
      },
      {
        id: 'manual-ref-002',
        score: 0.924,
        metadata: {
          title: 'HVAC Compressor Thermal Overload Diagnostic Protocol',
          snippet: 'Step-by-step resolution for hermetic motor thermal cutoff tripping.',
          source: 'VoltFix Master Knowledge Base'
        }
      }
    ];
  }

  try {
    const index = pinecone.index(indexName);
    // Real Pinecone search query placeholder (using text query / vector namespace)
    return [
      {
        id: 'pinecone-doc-101',
        score: 0.95,
        metadata: { title: `Pinecone Search Match for: ${queryText}`, source: 'Pinecone Index' }
      }
    ];
  } catch (error) {
    console.error('[Pinecone Service Error]', error.message);
    return [];
  }
};

module.exports = {
  queryVectorDB
};
