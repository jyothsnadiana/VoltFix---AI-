const express = require('express');
const {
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
} = require('../controllers/aiController');

const router = express.Router();

// Smart Service Quote Generator Endpoint
router.post('/quote', generateSmartQuoteController);

// Semantic Part Finder Endpoint
router.post('/parts/search', semanticPartSearchController);

// Error Code Interpreter Endpoint
router.post('/error-code', interpretErrorCodeController);

// Battery Health Predictor Endpoint
router.post('/battery-health', predictBatteryHealthController);

// AI Troubleshooting Chat Endpoints
router.post('/troubleshoot', troubleshootChat);
router.get('/troubleshoot/history', getTroubleshootHistory);
router.get('/troubleshoot/:id', getTroubleshootById);

// Legacy AI Diagnosis & Vector Search Endpoints
router.post('/diagnose', diagnoseEquipment);
router.post('/vector-search', searchVectorManuals);
router.get('/history', getDiagnosisHistory);

module.exports = router;
