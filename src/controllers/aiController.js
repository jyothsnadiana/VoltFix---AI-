const Diagnosis = require('../models/Diagnosis');
const Part = require('../models/Part');
const {
  generateDiagnosis,
  generateTroubleshootAnswer,
  predictBatteryHealth,
  interpretErrorCode,
  searchPartsSemantically,
  generateSmartQuote
} = require('../services/geminiService');
const { searchManualVectors } = require('../services/ragService');
const { queryVectorDB } = require('../services/pineconeService');

// Default backup catalog displaying Image, Name, Brand, Voltage, Compatibility, Price, Description
const defaultPartCatalog = [
  {
    partNumber: 'PRT-48V-BAT',
    name: 'VoltFix 48V 17.5Ah High-Power Lithium Battery Pack',
    brand: 'VoltFix',
    voltage: '48V',
    compatibility: 'VoltFix Alpha, Super73 S2, Bosch Mid-Drive Systems',
    price: 380,
    description: 'High-capacity 14S Li-ion battery with integrated 50A CAN-bus BMS for e-bikes.',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop',
    category: 'Battery Cell'
  },
  {
    partNumber: 'PRT-BOSCH-CX',
    name: 'Bosch Performance Line CX Gen 4 Motor Assembly',
    brand: 'Bosch',
    voltage: '36V - 48V',
    compatibility: 'Bosch Performance CX, Specialized Turbo Levo',
    price: 650,
    description: '85 Nm peak torque electric motor drive unit with magnesium casing and thermal sensors.',
    image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&auto=format&fit=crop',
    category: 'Motor Assembly'
  },
  {
    partNumber: 'PRT-14S-BMS',
    name: 'Smart 14S 60A Active Balancing BMS Module',
    brand: 'VoltFix',
    voltage: '48V / 52V',
    compatibility: 'VoltFix Alpha, Universal 14S Lithium E-Bike Batteries',
    price: 120,
    description: 'Bluetooth & CAN bus smart BMS with active cell balancing and NTC thermal probes.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop',
    category: 'BMS Board'
  },
  {
    partNumber: 'PRT-BAFANG-MCU',
    name: 'Bafang BBSHD 1000W Sine Wave Motor Controller',
    brand: 'Bafang',
    voltage: '48V - 52V',
    compatibility: 'Bafang BBSHD 1000W, Specialized e-Bikes',
    price: 175,
    description: '30A 12-MOSFET sine-wave controller for smooth acceleration and thermal protection.',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop',
    category: 'Motor Controller'
  },
  {
    partNumber: 'PRT-SHIMANO-504',
    name: 'Shimano STEPS BT-E8010 504Wh Frame Battery',
    brand: 'Shimano',
    voltage: '36V',
    compatibility: 'Shimano STEPS E8000, E7000, EP8',
    price: 520,
    description: 'High-durability frame-mounted 504Wh battery pack with 1000 charge cycle lifespan.',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&auto=format&fit=crop',
    category: 'Battery Cell'
  }
];

/**
 * @desc    Generate Smart AI Service Repair Quote
 * @route   POST /api/ai/quote
 * @access  Public / Private
 */
const generateSmartQuoteController = async (req, res, next) => {
  try {
    const { description, issue, bikeModel, model, brand } = req.body;

    const userIssue = description || issue;

    if (!userIssue || userIssue.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a description of the bike issue to generate a quote.'
      });
    }

    const quoteResult = await generateSmartQuote({
      description: userIssue,
      bikeModel: bikeModel || model,
      brand
    });

    return res.status(200).json({
      success: true,
      message: 'Smart service quote generated successfully',
      data: quoteResult
    });
  } catch (error) {
    console.error('[Generate Smart Quote Controller Error]:', error);
    next(error);
  }
};

/**
 * @desc    Semantic Part Finder Search via Gemini AI & MongoDB
 * @route   POST /api/ai/parts/search
 * @access  Public / Private
 */
const semanticPartSearchController = async (req, res, next) => {
  try {
    const { query, description } = req.body;
    const searchQuery = query || description || '';

    let dbParts = [];
    try {
      dbParts = await Part.find();
    } catch (err) {
      console.warn('[Part DB Warning] MongoDB Part search fallback to default catalog:', err.message);
    }

    const catalogToSearch = dbParts.length > 0 ? dbParts : defaultPartCatalog;

    const matchedParts = await searchPartsSemantically({
      query: searchQuery,
      catalog: catalogToSearch
    });

    return res.status(200).json({
      success: true,
      query: searchQuery,
      count: matchedParts.length,
      data: matchedParts
    });
  } catch (error) {
    console.error('[Semantic Part Search Error]:', error);
    next(error);
  }
};

/**
 * @desc    Interpret DTC Error Code with Pinecone RAG Manuals & Gemini AI
 * @route   POST /api/ai/error-code
 * @access  Public / Private
 */
const interpretErrorCodeController = async (req, res, next) => {
  try {
    const { brand, model, bikeModel, errorCode, code } = req.body;

    const targetCode = errorCode || code;
    const targetBrand = brand || '';
    const targetModel = model || bikeModel || '';

    if (!targetCode || targetCode.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an Error Code (DTC) to interpret.'
      });
    }

    let manualChunks = [];
    const searchQuery = `Error code ${targetCode} ${targetBrand} ${targetModel}`;
    try {
      manualChunks = await searchManualVectors(searchQuery, { brand: targetBrand, model: targetModel }, 4);
    } catch (ragErr) {
      console.warn('[Error Code RAG Warning] Vector search skipped or unconfigured:', ragErr.message);
    }

    const result = await interpretErrorCode({
      brand: targetBrand,
      model: targetModel,
      errorCode: targetCode,
      manualChunks
    });

    return res.status(200).json({
      success: true,
      message: `Error code ${targetCode} interpreted successfully`,
      data: {
        ...result,
        retrievedManualChunks: manualChunks
      }
    });
  } catch (error) {
    console.error('[Interpret Error Code Controller Error]:', error);
    next(error);
  }
};

/**
 * @desc    Predict Battery Health, Remaining Life, Charging Tips, & Urgency via Gemini AI
 * @route   POST /api/ai/battery-health
 * @access  Public / Private
 */
const predictBatteryHealthController = async (req, res, next) => {
  try {
    const {
      batteryAge,
      chargeCycles,
      storageTemperature,
      batteryCapacity,
      mileage
    } = req.body;

    const prediction = await predictBatteryHealth({
      batteryAge,
      chargeCycles,
      storageTemperature,
      batteryCapacity,
      mileage
    });

    return res.status(200).json({
      success: true,
      message: 'Battery health prediction generated successfully',
      data: prediction
    });
  } catch (error) {
    console.error('[Predict Battery Health Error]:', error);
    next(error);
  }
};

/**
 * @desc    AI Troubleshooting Chat with RAG (Pinecone + Gemini)
 * @route   POST /api/ai/troubleshoot
 * @access  Public / Private
 */
const troubleshootChat = async (req, res, next) => {
  try {
    const { issue, problem, symptomsDescription, brand, model, bikeId, errorCode } = req.body;

    const userIssue = issue || problem || symptomsDescription;

    if (!userIssue || userIssue.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a bike issue or symptom description to troubleshoot.'
      });
    }

    let manualChunks = [];
    try {
      manualChunks = await searchManualVectors(userIssue, { brand, model }, 4);
    } catch (ragErr) {
      console.warn('[Troubleshoot RAG Warning] Vector search skipped or unconfigured:', ragErr.message);
    }

    const aiAnswer = await generateTroubleshootAnswer({
      issue: userIssue,
      brand,
      modelName: model,
      manualChunks
    });

    let savedDiagnosis = null;
    try {
      savedDiagnosis = await Diagnosis.create({
        user: req.user ? req.user._id : null,
        bike: bikeId || null,
        title: userIssue.substring(0, 100),
        applianceType: 'E-Bike Battery',
        symptomsDescription: userIssue,
        errorCode: errorCode || null,
        aiSolution: {
          problem: aiAnswer.problem,
          reason: aiAnswer.reason,
          solution: aiAnswer.solution,
          safetyInstructions: aiAnswer.safetyInstructions,
          relatedManual: aiAnswer.relatedManual,
          summary: `${aiAnswer.problem}\n\n${aiAnswer.reason}`,
          steps: aiAnswer.solution,
          safetyWarning: aiAnswer.safetyInstructions,
          confidenceScore: 0.95
        },
        vectorEmbeddingId: manualChunks.length > 0 ? manualChunks[0].id : null,
        status: 'Resolved'
      });
    } catch (dbErr) {
      console.error('[Troubleshoot MongoDB Save Error]:', dbErr.message);
    }

    return res.status(200).json({
      success: true,
      message: 'AI Troubleshooting response generated successfully',
      data: {
        problem: aiAnswer.problem,
        reason: aiAnswer.reason,
        solution: aiAnswer.solution,
        safetyInstructions: aiAnswer.safetyInstructions,
        relatedManual: aiAnswer.relatedManual,
        retrievedChunksCount: manualChunks.length,
        relevantManualChunks: manualChunks,
        diagnosisId: savedDiagnosis ? savedDiagnosis._id : null,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('[Troubleshoot Chat Controller Error]:', error);
    next(error);
  }
};

/**
 * @desc    Get user's troubleshooting & diagnosis history from MongoDB
 * @route   GET /api/ai/troubleshoot/history
 * @access  Private / Public
 */
const getTroubleshootHistory = async (req, res, next) => {
  try {
    const filter = req.user ? { user: req.user._id } : {};
    const history = await Diagnosis.find(filter)
      .populate('bike', 'model brand vin')
      .sort({ createdAt: -1 })
      .limit(50);

    return res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single troubleshooting record by ID
 * @route   GET /api/ai/troubleshoot/:id
 * @access  Public / Private
 */
const getTroubleshootById = async (req, res, next) => {
  try {
    const record = await Diagnosis.findById(req.params.id).populate('bike', 'model brand vin');
    if (!record) {
      return res.status(404).json({ success: false, message: 'Troubleshooting record not found' });
    }

    return res.status(200).json({
      success: true,
      data: record
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Generate AI Diagnosis & search vector references (Legacy Endpoint)
 * @route   POST /api/ai/diagnose
 * @access  Private
 */
const diagnoseEquipment = async (req, res, next) => {
  try {
    const { title, applianceType, symptomsDescription, voltageLevel } = req.body;

    if (!title || !applianceType || !symptomsDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, appliance type, and detailed fault symptoms.'
      });
    }

    const vectorMatches = await queryVectorDB(symptomsDescription, 3);
    const aiSolution = await generateDiagnosis({
      applianceType,
      symptomsDescription,
      voltageLevel: voltageLevel || 'Medium (230V-480V)'
    });

    const diagnosis = await Diagnosis.create({
      user: req.user ? req.user._id : null,
      title,
      applianceType,
      symptomsDescription,
      voltageLevel: voltageLevel || 'Medium (230V-480V)',
      aiSolution,
      vectorEmbeddingId: vectorMatches.length > 0 ? vectorMatches[0].id : null,
      status: 'Resolved'
    });

    res.status(201).json({
      success: true,
      message: 'Equipment diagnosis generated successfully',
      data: {
        diagnosis,
        vectorKnowledgeReferences: vectorMatches
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Perform standalone Pinecone Vector similarity search
 * @route   POST /api/ai/vector-search
 * @access  Private
 */
const searchVectorManuals = async (req, res, next) => {
  try {
    const { query, limit } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, message: 'Search query string is required.' });
    }

    const matches = await queryVectorDB(query, limit || 5);

    res.status(200).json({
      success: true,
      count: matches.length,
      query,
      results: matches
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's previous diagnosis logs
 * @route   GET /api/ai/history
 * @access  Private
 */
const getDiagnosisHistory = async (req, res, next) => {
  try {
    const filter = req.user ? { user: req.user._id } : {};
    const history = await Diagnosis.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  generateSmartQuoteController,
  semanticPartSearchController,
  interpretErrorCodeController,
  predictBatteryHealthController,
  troubleshootChat,
  getTroubleshootHistory,
  getTroubleshootById,
  diagnoseEquipment,
  searchVectorManuals,
  getDiagnosisHistory
};
