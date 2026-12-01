const express = require('express');
const multer = require('multer');
const {
  uploadManual,
  searchManual,
  deleteManual,
  getManuals
} = require('../controllers/manualController');

const router = express.Router();

// Multer memory storage configuration for PDF parsing
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 25 * 1024 * 1024 // 25MB max file size
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype === 'application/pdf' ||
      file.originalname.toLowerCase().endsWith('.pdf')
    ) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF manual files are allowed'), false);
    }
  }
});

// @route   POST /api/manuals/upload
router.post('/upload', upload.single('file'), uploadManual);

// @route   POST /api/manuals/search & GET /api/manuals/search
router.post('/search', searchManual);
router.get('/search', (req, res, next) => {
  req.body = { ...req.body, ...req.query };
  searchManual(req, res, next);
});

// @route   GET /api/manuals
router.get('/', getManuals);

// @route   DELETE /api/manuals/:id
router.delete('/:id', deleteManual);

module.exports = router;
