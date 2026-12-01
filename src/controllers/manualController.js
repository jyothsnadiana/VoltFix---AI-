const { Manual } = require('../models');
const {
  extractPdfPages,
  createChunks,
  storeVectorsInPinecone,
  searchManualVectors,
  deleteVectorsFromPinecone
} = require('../services/ragService');

/**
 * @desc    Upload & Process PDF Manual for RAG Pipeline
 * @route   POST /api/manuals/upload
 * @access  Private (Technician/Engineer/Admin)
 */
const uploadManual = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a valid PDF manual file'
      });
    }

    const { brand, model, manualName, type, category } = req.body;

    if (!brand || !model || !manualName) {
      return res.status(400).json({
        success: false,
        message: 'Missing required metadata: brand, model, and manualName are required'
      });
    }

    const manualType = type || category || 'General Maintenance';

    // 1. Create document entry in MongoDB to get manual ID
    const newManual = await Manual.create({
      title: manualName,
      bikeModel: model,
      motorBrand: brand,
      category: manualType,
      fileUrl: req.file.originalname || `${manualName}.pdf`,
      contentSummary: `PDF Service Manual for ${brand} ${model} (${manualType})`,
      uploadedBy: req.user ? req.user.id : null
    });

    // 2. Extract PDF text page-by-page
    const pdfPages = await extractPdfPages(req.file.buffer);

    if (pdfPages.length === 0) {
      await Manual.findByIdAndDelete(newManual._id);
      return res.status(400).json({
        success: false,
        message: 'Could not extract text from uploaded PDF file. Please ensure it contains selectable text.'
      });
    }

    // 3. Create text chunks with page numbers
    const chunks = createChunks(pdfPages, 700, 100);

    // 4. Generate embeddings via Gemini text-embedding-004 and store in Pinecone
    const metadata = {
      brand,
      model,
      manualName,
      type: manualType
    };

    let vectorResult = { storedCount: 0, pineconeActive: false };
    try {
      vectorResult = await storeVectorsInPinecone(chunks, metadata, newManual._id.toString());
      
      // Update manual with vector count/status
      newManual.contentSummary += ` - ${chunks.length} chunks indexed in Pinecone.`;
      await newManual.save();
    } catch (vectorErr) {
      console.error('[Manual Upload Vector Warning]', vectorErr.message);
    }

    return res.status(201).json({
      success: true,
      message: 'PDF Manual successfully processed and stored in RAG pipeline!',
      data: {
        manual: newManual,
        totalPagesExtracted: pdfPages.length,
        totalChunksIndexed: chunks.length,
        pineconeIndexed: vectorResult.pineconeActive
      }
    });
  } catch (error) {
    console.error('[Upload Manual Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while uploading and processing manual PDF'
    });
  }
};

/**
 * @desc    Search Manuals via RAG Vector Query
 * @route   POST /api/manuals/search
 * @access  Public / Private
 */
const searchManual = async (req, res) => {
  try {
    const { query, brand, model, type, topK } = req.body;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Search query string is required'
      });
    }

    const filters = {};
    if (brand) filters.brand = brand;
    if (model) filters.model = model;
    if (type) filters.type = type;

    const relevantChunks = await searchManualVectors(query, filters, topK || 5);

    return res.status(200).json({
      success: true,
      query,
      resultsCount: relevantChunks.length,
      chunks: relevantChunks
    });
  } catch (error) {
    console.error('[Search Manual Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while performing vector search on manuals'
    });
  }
};

/**
 * @desc    Delete Manual and its vectors from Pinecone & MongoDB
 * @route   DELETE /api/manuals/:id
 * @access  Private (Admin/Engineer)
 */
const deleteManual = async (req, res) => {
  try {
    const manualId = req.params.id;

    const manual = await Manual.findById(manualId);
    if (!manual) {
      return res.status(404).json({
        success: false,
        message: 'Manual not found'
      });
    }

    // 1. Delete vectors from Pinecone
    await deleteVectorsFromPinecone(manualId);

    // 2. Delete document from MongoDB
    await Manual.findByIdAndDelete(manualId);

    return res.status(200).json({
      success: true,
      message: `Manual '${manual.title}' and associated RAG vectors deleted successfully`
    });
  } catch (error) {
    console.error('[Delete Manual Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while deleting manual'
    });
  }
};

/**
 * @desc    Get All Manuals
 * @route   GET /api/manuals
 * @access  Public / Private
 */
const getManuals = async (req, res) => {
  try {
    const { model, brand, category } = req.query;
    const filter = {};

    if (model) filter.bikeModel = model;
    if (brand) filter.motorBrand = brand;
    if (category) filter.category = category;

    const manuals = await Manual.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: manuals.length,
      data: manuals
    });
  } catch (error) {
    console.error('[Get Manuals Error]:', error);
    return res.status(500).json({
      success: false,
      message: error.message || 'Server error while fetching manuals'
    });
  }
};

module.exports = {
  uploadManual,
  searchManual,
  deleteManual,
  getManuals
};
