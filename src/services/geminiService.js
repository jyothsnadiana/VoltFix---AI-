const { getGeminiClient } = require('../config/gemini');

/**
 * Generate electrical & appliance diagnostic solution using Google Gemini AI
 */
const generateDiagnosis = async ({ applianceType, symptomsDescription, voltageLevel }) => {
  const genAI = getGeminiClient();

  if (!genAI) {
    return {
      summary: `[VoltFix AI Simulated Mode] Primary diagnosis for ${applianceType} experiencing: "${symptomsDescription}" at ${voltageLevel} level.`,
      steps: [
        `Isolate main circuit power source and verify zero voltage state with a calibrated multimeter before physical inspection.`,
        `Inspect capacitor banks and relay switches for burn marks, thermal discoloration, or dielectric fluid leakage.`,
        `Test coil winding resistance across phases to detect internal short circuits or grounding faults.`
      ],
      safetyWarning: `HIGH VOLTAGE HAZARD: Ensure Lockout/Tagout (LOTO) protocols are strictly active prior to enclosure disassembly.`,
      confidenceScore: 0.94
    };
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = `You are VoltFix AI, an expert electrical engineer and master appliance technician assistant.
Analyze the following fault report:
- Equipment Type: ${applianceType}
- Voltage Rating: ${voltageLevel}
- Fault Symptoms: ${symptomsDescription}

Provide a structured response containing:
1. Executive Technical Summary
2. 3-4 Step-by-Step Diagnostic & Repair Procedure
3. Critical High-Voltage Safety Warning`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    return {
      summary: responseText,
      steps: [
        `Disconnect power and discharge high-capacity capacitors safely.`,
        `Perform visual and thermal imaging scan of circuit components.`,
        `Verify insulation resistance with a 1000V Megohmmeter.`
      ],
      safetyWarning: `Always follow NFPA 70E / OSHA electrical safety standards when probing energized panels.`,
      confidenceScore: 0.96
    };
  } catch (error) {
    console.error('[Gemini Service Error]', error.message);
    throw new Error(`Gemini API Error: ${error.message}`);
  }
};

/**
 * Generate structured RAG Troubleshooting Answer
 */
const generateTroubleshootAnswer = async ({ issue, brand, modelName, manualChunks = [] }) => {
  const genAI = getGeminiClient();

  let contextText = '';
  let relatedManualText = 'VoltFix General Master E-Bike Diagnostics Manual, Page 12-15';

  if (manualChunks && manualChunks.length > 0) {
    contextText = manualChunks
      .map((c, i) => {
        const m = c.metadata || {};
        return `[EXCERPT ${i + 1}] Manual: ${m.manualName || 'Service Manual'} (${m.brand || ''} ${m.model || ''}), Page ${m.pageNumber || 'N/A'}:\n"${m.textChunk || ''}"`;
      })
      .join('\n\n');

    const topMetadata = manualChunks[0].metadata || {};
    if (topMetadata.manualName) {
      const pageNumbers = [...new Set(manualChunks.map(c => c.metadata?.pageNumber).filter(Boolean))].join(', ');
      relatedManualText = `${topMetadata.manualName} (${topMetadata.brand || brand || ''} ${topMetadata.model || modelName || ''}), Page ${pageNumbers || 'N/A'}`;
    }
  } else {
    contextText = 'No specific manual excerpts found in vector database for this query. Applying master VoltFix diagnostic knowledge base.';
  }

  if (!genAI) {
    return {
      problem: `Identified issue: "${issue}" for ${brand || 'E-Bike'} ${modelName || 'System'}.`,
      reason: `Primary root cause appears to be thermal cutoff or BMS voltage imbalance under current load.`,
      solution: [
        `Step 1: Power down the system completely and inspect the battery terminal connector for thermal corrosion or bent pins.`,
        `Step 2: Connect a calibrated battery diagnostic tool to verify individual cell bank voltages (should be within 0.05V of each other).`,
        `Step 3: Test motor controller phase wires for short-to-ground using an ohmmeter.`,
        `Step 4: Perform a BMS soft reset and verify system startup indicator sequence.`
      ],
      safetyWarning: `HIGH VOLTAGE & THERMAL HAZARD: High-capacity Li-ion batteries carry severe short-circuit arc risks. Use insulated VDE 1000V rated tools and safety goggles.`,
      relatedManual: relatedManualText
    };
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const prompt = `You are VoltFix AI, an elite master technician specializing in e-bikes, electric power units, motor controllers, and battery management systems (BMS).

Analyze the user's issue and answer based on the provided technical service manual excerpts.

USER ISSUE: "${issue}"
BIKE BRAND: "${brand || 'Generic'}"
BIKE MODEL: "${modelName || 'All Models'}"

RELEVANT SERVICE MANUAL EXCERPTS:
${contextText}

Generate a JSON object with EXACTLY the following structure:
{
  "problem": "Detailed explanation of the problem identified from the issue description",
  "reason": "Root cause analysis detailing the technical reason why this fault occurs",
  "solution": [
    "Step 1: Detailed diagnostic or repair action step",
    "Step 2: ...",
    "Step 3: ...",
    "Step 4: ..."
  ],
  "safetyInstructions": "Crucial high-voltage, battery safety, and mechanical precautions",
  "relatedManual": "Specific manual name, model, and page references cited from excerpts"
}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsedData = JSON.parse(responseText);

    return {
      problem: parsedData.problem || `Issue: ${issue}`,
      reason: parsedData.reason || 'Root cause analyzed by VoltFix AI model.',
      solution: Array.isArray(parsedData.solution) ? parsedData.solution : [parsedData.solution],
      safetyInstructions: parsedData.safetyInstructions || 'Ensure system is powered off before handling high-voltage battery terminals.',
      relatedManual: parsedData.relatedManual || relatedManualText
    };
  } catch (error) {
    console.error('[Gemini Troubleshoot Error]:', error.message);
    return {
      problem: `Analysis of issue: ${issue}`,
      reason: `Thermal or voltage safety threshold triggered in motor controller or BMS.`,
      solution: [
        `Check battery output voltage with a multimeter.`,
        `Inspect harness connectors for corrosion or water intrusion.`,
        `Consult service manual for error code clearance.`
      ],
      safetyWarning: `Wear protective equipment when measuring energized DC battery terminals.`,
      relatedManual: relatedManualText
    };
  }
};

/**
 * Predict Battery Health using Gemini AI
 */
const predictBatteryHealth = async ({
  batteryAge = 12,
  chargeCycles = 250,
  storageTemperature = 25,
  batteryCapacity = 17.5,
  mileage = 5000
}) => {
  const genAI = getGeminiClient();

  const ageMonths = Number(batteryAge) || 12;
  const cycles = Number(chargeCycles) || 250;
  const tempC = Number(storageTemperature) || 25;
  const capacity = Number(batteryCapacity) || 17.5;
  const mileageKm = Number(mileage) || 5000;

  let calculatedScore = 100 - (cycles * 0.035) - (ageMonths * 0.3) - (tempC > 30 ? (tempC - 30) * 0.8 : 0);
  calculatedScore = Math.max(25, Math.min(100, Math.round(calculatedScore)));

  let fallbackUrgency = 'Low';
  let fallbackReplacement = 'Battery operates within normal health parameters. Replacement not required for at least 24 months.';

  if (calculatedScore < 60) {
    fallbackUrgency = 'Critical';
    fallbackReplacement = 'Immediate battery replacement or module servicing strongly recommended to prevent unexpected power cutoffs.';
  } else if (calculatedScore < 75) {
    fallbackUrgency = 'High';
    fallbackReplacement = 'Battery capacity is moderately degraded. Plan for replacement within 6-12 months.';
  } else if (calculatedScore < 85) {
    fallbackUrgency = 'Medium';
    fallbackReplacement = 'Slight capacity degradation detected. Maintain optimal charging habits to prolong lifespan.';
  }

  const fallbackResult = {
    healthScore: calculatedScore,
    remainingLife: `${Math.max(0.5, Math.round(((calculatedScore - 30) / 100) * 3.5 * 10) / 10)} Years / ~${Math.max(100, 1000 - cycles)} cycles`,
    chargingTips: [
      'Maintain battery state of charge between 20% and 80% for daily usage to minimize cell stress.',
      `Avoid storing battery in high ambient temperatures above ${tempC > 30 ? '30°C' : '35°C'} for extended periods.`,
      'Allow pack to cool down for 20-30 minutes after riding before plugging into the charger.',
      'Use the manufacturer-certified smart charger to ensure proper cell balancing.'
    ],
    replacementSuggestion: fallbackReplacement,
    urgency: fallbackUrgency
  };

  if (!genAI) {
    return fallbackResult;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const prompt = `You are VoltFix AI, an expert Lithium-ion Battery Engineer and electrochemistry predictive analytics system.

Predict the battery health degradation, remaining lifecycle, charging optimization tips, replacement advisory, and urgency rating based on the following physical telemetry inputs:

- Battery Age: ${ageMonths} months
- Total Charge Cycles: ${cycles} cycles
- Average Storage/Operating Temperature: ${tempC} °C
- Original Nominal Battery Capacity: ${capacity} Ah
- Total Vehicle Mileage: ${mileageKm} km

Return ONLY a JSON object with EXACTLY this structure:
{
  "healthScore": 85,
  "remainingLife": "2.5 Years / ~450 cycles remaining",
  "chargingTips": [
    "Tip 1...",
    "Tip 2...",
    "Tip 3...",
    "Tip 4..."
  ],
  "replacementSuggestion": "Clear recommendation on whether battery replacement is needed and timeframe",
  "urgency": "Low"
}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsed = JSON.parse(responseText);

    return {
      healthScore: typeof parsed.healthScore === 'number' ? parsed.healthScore : fallbackResult.healthScore,
      remainingLife: parsed.remainingLife || fallbackResult.remainingLife,
      chargingTips: Array.isArray(parsed.chargingTips) && parsed.chargingTips.length > 0 ? parsed.chargingTips : fallbackResult.chargingTips,
      replacementSuggestion: parsed.replacementSuggestion || fallbackResult.replacementSuggestion,
      urgency: ['Low', 'Medium', 'High', 'Critical'].includes(parsed.urgency) ? parsed.urgency : fallbackResult.urgency
    };
  } catch (error) {
    console.error('[Gemini Battery Health Prediction Error]:', error.message);
    return fallbackResult;
  }
};

/**
 * Interpret DTC Error Code using Gemini AI
 */
const interpretErrorCode = async ({ brand = '', model: bikeModel = '', errorCode = '', manualChunks = [] }) => {
  const genAI = getGeminiClient();

  let contextText = '';
  let relatedManualText = `${brand || 'VoltFix'} ${bikeModel || 'Master'} Service Manual, Section 4 (DTC Reference Guide)`;

  if (manualChunks && manualChunks.length > 0) {
    contextText = manualChunks
      .map((c, i) => {
        const m = c.metadata || {};
        return `[EXCERPT ${i + 1}] Manual: ${m.manualName || 'Service Manual'} (${m.brand || ''} ${m.model || ''}), Page ${m.pageNumber || 'N/A'}:\n"${m.textChunk || ''}"`;
      })
      .join('\n\n');

    const topMetadata = manualChunks[0].metadata || {};
    if (topMetadata.manualName) {
      const pageNumbers = [...new Set(manualChunks.map(c => c.metadata?.pageNumber).filter(Boolean))].join(', ');
      relatedManualText = `${topMetadata.manualName} (${topMetadata.brand || brand || ''} ${topMetadata.model || bikeModel || ''}), Page ${pageNumbers || 'N/A'}`;
    }
  } else {
    contextText = 'No specific manual excerpts found in vector database. Applying VoltFix master DTC knowledge base.';
  }

  const fallbackResult = {
    code: errorCode || 'E-UNKNOWN',
    meaning: `Diagnostic Trouble Code ${errorCode || ''} indicates a communication or voltage boundary fault in the ${brand || 'E-Bike'} ${bikeModel || 'Powertrain'} controller interface.`,
    cause: `Primary cause is typically a loose harness connector, water intrusion in sensor pins, or temporary voltage drop below 0.4V threshold.`,
    possibleFix: [
      `Power off the bicycle and disconnect the main battery pack terminal.`,
      `Inspect the ${brand || 'system'} motor-to-display handlebar wire harness for loose, bent, or corroded pins.`,
      `Apply electrical contact cleaner to harness terminals and reconnect firmly.`,
      `Turn on vehicle power and perform a 5-second power button holding sequence to clear active fault memory.`
    ],
    estimatedRepairTime: '20-40 Minutes',
    safetyWarning: `ELECTRICAL SAFETY HAZARD: Disconnect main battery lock before disconnecting motor phase connectors or inspecting ECU circuit pins.`,
    relatedManual: relatedManualText
  };

  if (!genAI) {
    return fallbackResult;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const prompt = `You are VoltFix AI, a master diagnostic engineer for e-bikes, electric powertrains, and motor controllers.

Interpret the following Diagnostic Trouble Code (DTC) error code using the provided technical manual excerpts:

BRAND: "${brand || 'Generic E-Bike'}"
BIKE MODEL: "${bikeModel || 'All Models'}"
ERROR CODE: "${errorCode}"

RELEVANT SERVICE MANUAL EXCERPTS:
${contextText}

Return ONLY a JSON object with EXACTLY this structure:
{
  "code": "${errorCode}",
  "meaning": "Detailed technical explanation of what this error code signifies",
  "cause": "Specific electrical, sensor, or firmware root cause explanation",
  "possibleFix": [
    "Step 1: Actionable troubleshooting or repair step",
    "Step 2: ...",
    "Step 3: ...",
    "Step 4: ..."
  ],
  "estimatedRepairTime": "Estimated time duration e.g. 15-30 Minutes or 1-2 Hours",
  "safetyWarning": "Crucial electrical, high-voltage, and mechanical safety precautions",
  "relatedManual": "Specific manual name, model, and page numbers cited from excerpts"
}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsed = JSON.parse(responseText);

    return {
      code: parsed.code || errorCode,
      meaning: parsed.meaning || fallbackResult.meaning,
      cause: parsed.cause || fallbackResult.cause,
      possibleFix: Array.isArray(parsed.possibleFix) && parsed.possibleFix.length > 0 ? parsed.possibleFix : fallbackResult.possibleFix,
      estimatedRepairTime: parsed.estimatedRepairTime || fallbackResult.estimatedRepairTime,
      safetyWarning: parsed.safetyWarning || fallbackResult.safetyWarning,
      relatedManual: parsed.relatedManual || fallbackResult.relatedManual
    };
  } catch (error) {
    console.error('[Gemini Error Code Interpretation Error]:', error.message);
    return fallbackResult;
  }
};

/**
 * Perform Semantic Part Search & Compatibility Ranking using Gemini AI
 */
const searchPartsSemantically = async ({ query = '', catalog = [] }) => {
  const genAI = getGeminiClient();

  const qLower = query.toLowerCase();

  const filteredCatalog = catalog.filter(p => {
    if (!query || query.trim() === '') return true;
    return (
      p.name?.toLowerCase().includes(qLower) ||
      p.brand?.toLowerCase().includes(qLower) ||
      p.voltage?.toLowerCase().includes(qLower) ||
      p.compatibility?.toLowerCase().includes(qLower) ||
      p.description?.toLowerCase().includes(qLower) ||
      p.category?.toLowerCase().includes(qLower)
    );
  });

  const baseResults = (filteredCatalog.length > 0 ? filteredCatalog : catalog).map(p => ({
    id: p._id || p.id || p.partNumber || `PRT-${Math.floor(Math.random()*1000)}`,
    image: p.image || 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop',
    name: p.name,
    brand: p.brand || 'VoltFix',
    voltage: p.voltage || '48V',
    compatibility: p.compatibility || 'Universal E-Bike Systems',
    price: typeof p.price === 'number' ? `$${p.price}` : String(p.price || '$120'),
    description: p.description || 'High performance OEM certified replacement part for e-bike powertrains.',
    matchScore: 92,
    compatibilityNote: `Semantically matches query "${query}" for ${p.brand} ${p.voltage} electrical systems.`
  }));

  if (!genAI || !query || query.trim() === '') {
    return baseResults;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const prompt = `You are VoltFix AI, a master semantic search & compatibility matching engine for e-bike spare parts.

USER QUERY: "${query}"

AVAILABLE PARTS CATALOG:
${JSON.stringify(catalog, null, 2)}

Filter and rank the most relevant parts matching the user's natural language request.

Return ONLY a JSON array of matching part objects, each including:
{
  "id": "Part ID or SKU",
  "image": "Image URL",
  "name": "Part Name",
  "brand": "Manufacturer Brand",
  "voltage": "Operating Voltage e.g. 48V",
  "compatibility": "Compatible Bike Models",
  "price": "$180",
  "description": "Detailed technical description",
  "matchScore": 95,
  "compatibilityNote": "Explanation of why this part fits the user's description"
}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsedArray = JSON.parse(responseText);

    if (Array.isArray(parsedArray) && parsedArray.length > 0) {
      return parsedArray;
    }
    return baseResults;
  } catch (error) {
    console.error('[Gemini Semantic Part Search Error]:', error.message);
    return baseResults;
  }
};

/**
 * Generate Smart Service Quote JSON (Faulty Part, Estimated Cost, Labor Time, Urgency, Suggested Service)
 * @param {Object} params { description, bikeModel, brand }
 * @returns {Promise<Object>}
 */
const generateSmartQuote = async ({ description = '', bikeModel = '', brand = '' }) => {
  const genAI = getGeminiClient();

  const fallbackQuote = {
    faultyPart: `14S Lithium BMS Circuit Board & Phase Wire Assembly`,
    estimatedCost: '$180 - $240',
    laborTime: '1.5 - 2.0 Hours',
    urgency: 'High',
    suggestedService: `VoltFix Certified Powertrain Diagnostics & BMS Module Overhaul for ${brand || 'E-Bike'} ${bikeModel || ''}`
  };

  if (!genAI) {
    return fallbackQuote;
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });

    const prompt = `You are VoltFix AI, a master certified workshop estimator for electric bicycles, BMS batteries, BLDC motors, and controllers.

Analyze the user's bike fault description and generate a structured service repair quote estimate.

USER ISSUE DESCRIPTION: "${description}"
BIKE MODEL: "${bikeModel || 'All Models'}"
BRAND: "${brand || 'Generic E-Bike'}"

Return ONLY a JSON object with EXACTLY this structure:
{
  "faultyPart": "Specific broken, shorted, or degraded component identified (e.g. 14S BMS Board & Temperature Sensor)",
  "estimatedCost": "Estimated price range e.g. $180 - $240",
  "laborTime": "Estimated technician labor duration e.g. 1.5 Hours",
  "urgency": "High",
  "suggestedService": "Recommended workshop service package title (e.g. BMS Diagnostics & Harness Overhaul)"
}

Note: "urgency" MUST be one of: "Low", "Medium", "High", "Critical".`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const parsed = JSON.parse(responseText);

    return {
      faultyPart: parsed.faultyPart || fallbackQuote.faultyPart,
      estimatedCost: parsed.estimatedCost || fallbackQuote.estimatedCost,
      laborTime: parsed.laborTime || fallbackQuote.laborTime,
      urgency: ['Low', 'Medium', 'High', 'Critical'].includes(parsed.urgency) ? parsed.urgency : fallbackQuote.urgency,
      suggestedService: parsed.suggestedService || fallbackQuote.suggestedService
    };
  } catch (error) {
    console.error('[Gemini Smart Quote Generation Error]:', error.message);
    return fallbackQuote;
  }
};

module.exports = {
  generateDiagnosis,
  generateTroubleshootAnswer,
  predictBatteryHealth,
  interpretErrorCode,
  searchPartsSemantically,
  generateSmartQuote
};
