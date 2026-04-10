const Temple = require('../models/Temple');

// Get all temples
exports.getAllTemples = async (req, res) => {
  try {
    const temples = await Temple.find({ isActive: true })
      .sort({ createdAt: -1 });
    res.json({
      success: true,
      count: temples.length,
      data: temples
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching temples',
      error: error.message
    });
  }
};

// Get single temple by ID
exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);
    if (!temple) {
      return res.status(404).json({
        success: false,
        message: 'Temple not found'
      });
    }
    res.json({
      success: true,
      data: temple
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching temple',
      error: error.message
    });
  }
};

// Create new temple
exports.createTemple = async (req, res) => {
  try {
    const temple = new Temple(req.body);
    await temple.save();
    res.status(201).json({
      success: true,
      message: 'Temple created successfully',
      data: temple
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating temple',
      error: error.message
    });
  }
};

// Update temple
exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!temple) {
      return res.status(404).json({
        success: false,
        message: 'Temple not found'
      });
    }
    res.json({
      success: true,
      message: 'Temple updated successfully',
      data: temple
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating temple',
      error: error.message
    });
  }
};

// Delete temple (soft delete)
exports.deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );
    if (!temple) {
      return res.status(404).json({
        success: false,
        message: 'Temple not found'
      });
    }
    res.json({
      success: true,
      message: 'Temple deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting temple',
      error: error.message
    });
  }
};

// Search temples by deity or location
exports.searchTemples = async (req, res) => {
  try {
    const { deity, city, state } = req.query;
    let query = { isActive: true };

    if (deity) {
      query.deity = new RegExp(deity, 'i');
    }
    if (city) {
      query['address.city'] = new RegExp(city, 'i');
    }
    if (state) {
      query['address.state'] = new RegExp(state, 'i');
    }

    const temples = await Temple.find(query);
    res.json({
      success: true,
      count: temples.length,
      data: temples
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching temples',
      error: error.message
    });
  }
};
