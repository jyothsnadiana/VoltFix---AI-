const Bike = require('../models/Bike');

// @desc    Get all bikes for current user
// @route   GET /api/bikes
// @access  Private
const getBikes = async (req, res, next) => {
  try {
    const bikes = await Bike.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: bikes.length,
      data: bikes
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single bike by ID
// @route   GET /api/bikes/:id
// @access  Private
const getBikeById = async (req, res, next) => {
  try {
    const bike = await Bike.findOne({ _id: req.params.id, user: req.user._id });
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: 'Bike not found or you do not have permission to view it.'
      });
    }
    res.status(200).json({
      success: true,
      data: bike
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new bike
// @route   POST /api/bikes
// @access  Private
const createBike = async (req, res, next) => {
  try {
    const {
      brand,
      model,
      year,
      batteryCapacity,
      voltage,
      motorType,
      mileage,
      vinNumber,
      purchaseDate,
      batteryAge,
      warrantyExpiry,
      lastServiceDate
    } = req.body;

    const newBike = await Bike.create({
      user: req.user._id,
      brand,
      model,
      year,
      batteryCapacity,
      voltage,
      motorType,
      mileage: mileage || 0,
      vinNumber: vinNumber || '',
      purchaseDate: purchaseDate || new Date(),
      batteryAge: batteryAge || 0,
      warrantyExpiry,
      lastServiceDate
    });

    res.status(201).json({
      success: true,
      message: 'Bike registered successfully',
      data: newBike
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update existing bike
// @route   PUT /api/bikes/:id
// @access  Private
const updateBike = async (req, res, next) => {
  try {
    let bike = await Bike.findOne({ _id: req.params.id, user: req.user._id });
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: 'Bike not found or you do not have permission to modify it.'
      });
    }

    const fieldsToUpdate = [
      'brand',
      'model',
      'year',
      'batteryCapacity',
      'voltage',
      'motorType',
      'mileage',
      'vinNumber',
      'purchaseDate',
      'batteryAge',
      'warrantyExpiry',
      'lastServiceDate'
    ];

    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        bike[field] = req.body[field];
      }
    });

    const updatedBike = await bike.save();

    res.status(200).json({
      success: true,
      message: 'Bike details updated successfully',
      data: updatedBike
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete bike
// @route   DELETE /api/bikes/:id
// @access  Private
const deleteBike = async (req, res, next) => {
  try {
    const bike = await Bike.findOne({ _id: req.params.id, user: req.user._id });
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: 'Bike not found or you do not have permission to delete it.'
      });
    }

    await Bike.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Bike deleted successfully',
      data: { id: req.params.id }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBikes,
  getBikeById,
  createBike,
  updateBike,
  deleteBike
};
