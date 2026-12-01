const ServiceLog = require('../models/ServiceLog');
const Bike = require('../models/Bike');

// @desc    Get all service logs for authenticated user (optional filter by bike)
// @route   GET /api/services
// @access  Private
const getServiceLogs = async (req, res, next) => {
  try {
    const filter = { user: req.user._id };
    if (req.query.bikeId || req.query.bike) {
      filter.bike = req.query.bikeId || req.query.bike;
    }

    const serviceLogs = await ServiceLog.find(filter)
      .populate('bike', 'brand model year vinNumber voltage batteryCapacity')
      .sort({ serviceDate: -1 });

    res.status(200).json({
      success: true,
      count: serviceLogs.length,
      data: serviceLogs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get service logs for specific bike
// @route   GET /api/services/bike/:bikeId
// @access  Private
const getServiceLogsByBike = async (req, res, next) => {
  try {
    const bike = await Bike.findOne({ _id: req.params.bikeId, user: req.user._id });
    if (!bike) {
      return res.status(404).json({
        success: false,
        message: 'Bike not found or unauthorized.'
      });
    }

    const logs = await ServiceLog.find({ bike: req.params.bikeId, user: req.user._id })
      .populate('bike', 'brand model year vinNumber')
      .sort({ serviceDate: -1 });

    res.status(200).json({
      success: true,
      count: logs.length,
      data: logs
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single service log by ID
// @route   GET /api/services/:id
// @access  Private
const getServiceLogById = async (req, res, next) => {
  try {
    const log = await ServiceLog.findOne({ _id: req.params.id, user: req.user._id })
      .populate('bike', 'brand model year vinNumber');

    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: log
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a service record
// @route   POST /api/services
// @access  Private
const createServiceLog = async (req, res, next) => {
  try {
    const {
      bike,
      serviceDate,
      serviceType,
      description,
      replacedParts,
      cost,
      serviceCenter,
      nextServiceDate
    } = req.body;

    // Verify bike ownership
    const targetBike = await Bike.findOne({ _id: bike, user: req.user._id });
    if (!targetBike) {
      return res.status(404).json({
        success: false,
        message: 'Target bike not found or unauthorized.'
      });
    }

    // Process replacedParts into array of strings if passed as string
    let partsArray = replacedParts;
    if (typeof replacedParts === 'string') {
      partsArray = replacedParts.split(',').map((p) => p.trim()).filter(Boolean);
    }

    const newLog = await ServiceLog.create({
      bike,
      user: req.user._id,
      serviceDate: serviceDate || new Date(),
      serviceType: serviceType || 'Routine Maintenance',
      description,
      replacedParts: Array.isArray(partsArray) ? partsArray : [],
      cost: cost !== undefined ? Number(cost) : 0,
      serviceCenter: serviceCenter || 'VoltFix Authorized Care Center',
      nextServiceDate
    });

    // Update bike's lastServiceDate
    targetBike.lastServiceDate = serviceDate || new Date();
    await targetBike.save();

    const populatedLog = await ServiceLog.findById(newLog._id).populate('bike', 'brand model year vinNumber');

    res.status(201).json({
      success: true,
      message: 'Service record added successfully',
      data: populatedLog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update service log
// @route   PUT /api/services/:id
// @access  Private
const updateServiceLog = async (req, res, next) => {
  try {
    let log = await ServiceLog.findOne({ _id: req.params.id, user: req.user._id });
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found or unauthorized.'
      });
    }

    const fieldsToUpdate = [
      'serviceDate',
      'serviceType',
      'description',
      'replacedParts',
      'cost',
      'serviceCenter',
      'nextServiceDate'
    ];

    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        if (field === 'replacedParts' && typeof req.body[field] === 'string') {
          log[field] = req.body[field].split(',').map((p) => p.trim()).filter(Boolean);
        } else {
          log[field] = req.body[field];
        }
      }
    });

    await log.save();
    const updatedLog = await ServiceLog.findById(log._id).populate('bike', 'brand model year vinNumber');

    res.status(200).json({
      success: true,
      message: 'Service record updated successfully',
      data: updatedLog
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete service log
// @route   DELETE /api/services/:id
// @access  Private
const deleteServiceLog = async (req, res, next) => {
  try {
    const log = await ServiceLog.findOne({ _id: req.params.id, user: req.user._id });
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Service record not found or unauthorized.'
      });
    }

    await ServiceLog.deleteOne({ _id: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Service record deleted successfully',
      data: { id: req.params.id }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServiceLogs,
  getServiceLogsByBike,
  getServiceLogById,
  createServiceLog,
  updateServiceLog,
  deleteServiceLog
};
