const Pooja = require('../models/Pooja');

// Get all poojas
exports.getAllPoojas = async (req, res) => {
  try {
    const poojas = await Pooja.find();
    
    res.json({
      success: true,
      count: poojas.length,
      data: poojas
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching poojas',
      error: error.message
    });
  }
};

// Get pooja by ID
exports.getPoojaById = async (req, res) => {
  try {
    const pooja = await Pooja.findById(req.params.id);
    
    if (!pooja) {
      return res.status(404).json({
        success: false,
        message: 'Pooja not found'
      });
    }
    
    res.json({
      success: true,
      data: pooja
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching pooja',
      error: error.message
    });
  }
};

// Create new pooja
exports.createPooja = async (req, res) => {
  try {
    const pooja = new Pooja(req.body);
    await pooja.save();
    
    res.status(201).json({
      success: true,
      message: 'Pooja created successfully',
      data: pooja
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error creating pooja',
      error: error.message
    });
  }
};

// Update pooja
exports.updatePooja = async (req, res) => {
  try {
    const pooja = await Pooja.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!pooja) {
      return res.status(404).json({
        success: false,
        message: 'Pooja not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pooja updated successfully',
      data: pooja
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error updating pooja',
      error: error.message
    });
  }
};

// Delete pooja
exports.deletePooja = async (req, res) => {
  try {
    const pooja = await Pooja.findByIdAndDelete(req.params.id);
    
    if (!pooja) {
      return res.status(404).json({
        success: false,
        message: 'Pooja not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Pooja deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting pooja',
      error: error.message
    });
  }
};
