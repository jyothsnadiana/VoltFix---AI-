const express = require('express');
const {
  getBikes,
  getBikeById,
  createBike,
  updateBike,
  deleteBike
} = require('../controllers/bikeController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

// All bike routes require authentication
router.use(protect);

router.route('/')
  .get(getBikes)
  .post(createBike);

router.route('/:id')
  .get(getBikeById)
  .put(updateBike)
  .delete(deleteBike);

module.exports = router;
