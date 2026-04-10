const Darshan = require('../models/Darshan');

// Get all darshan bookings
exports.getAllDarshan = async (req, res) => {
  try {
    const bookings = await Darshan.find()
      .populate('templeId', 'name deity')
      .populate('devoteeId', 'name email phone')
      .sort({ bookingDate: -1 });
    
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching darshan bookings',
      error: error.message
    });
  }
};

// Get darshan by ID
exports.getDarshanById = async (req, res) => {
  try {
    const booking = await Darshan.findById(req.params.id)
      .populate('templeId')
      .populate('devoteeId');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
};

// Create new darshan booking
exports.createDarshan = async (req, res) => {
  try {
    const booking = new Darshan(req.body);
    await booking.save();
    
    res.status(201).json({
      success: true,
      message: 'Darshan booked successfully',
      data: booking
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
};

// Update darshan booking
exports.updateDarshan = async (req, res) => {
  try {
    const booking = await Darshan.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Booking updated successfully',
      data: booking
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating booking',
      error: error.message
    });
  }
};

// Cancel darshan booking
exports.cancelDarshan = async (req, res) => {
  try {
    const booking = await Darshan.findByIdAndUpdate(
      req.params.id,
      { status: 'Cancelled' },
      { new: true }
    );
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Booking cancelled successfully',
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking',
      error: error.message
    });
  }
};

// Get bookings by devotee
exports.getDarshanByDevotee = async (req, res) => {
  try {
    const bookings = await Darshan.find({ devoteeId: req.params.devoteeId })
      .populate('templeId', 'name deity')
      .sort({ bookingDate: -1 });
    
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching devotee bookings',
      error: error.message
    });
  }
};

// Get bookings by temple
exports.getDarshanByTemple = async (req, res) => {
  try {
    const bookings = await Darshan.find({ templeId: req.params.templeId })
      .populate('devoteeId', 'name email phone')
      .sort({ bookingDate: -1 });
    
    res.json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching temple bookings',
      error: error.message
    });
  }
};
