const express = require('express');
const router = express.Router();
const Pooja = require('../models/Pooja');

// Get all poojas
router.get('/', async (req, res) => {
  try {
    const poojas = await Pooja.find({ isActive: true }).sort({ name: 1 });
    res.json(poojas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single pooja
router.get('/:id', async (req, res) => {
  try {
    const pooja = await Pooja.findById(req.params.id);
    
    if (!pooja) {
      return res.status(404).json({ message: 'Pooja not found' });
    }
    res.json(pooja);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get poojas by category
router.get('/category/:category', async (req, res) => {
  try {
    const poojas = await Pooja.find({ 
      category: req.params.category,
      isActive: true 
    });
    res.json(poojas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create pooja
router.post('/', async (req, res) => {
  const pooja = new Pooja(req.body);
  
  try {
    const newPooja = await pooja.save();
    res.status(201).json(newPooja);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update pooja
router.put('/:id', async (req, res) => {
  try {
    const pooja = await Pooja.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!pooja) {
      return res.status(404).json({ message: 'Pooja not found' });
    }
    
    res.json(pooja);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete pooja
router.delete('/:id', async (req, res) => {
  try {
    const pooja = await Pooja.findByIdAndDelete(req.params.id);
    
    if (!pooja) {
      return res.status(404).json({ message: 'Pooja not found' });
    }
    
    res.json({ message: 'Pooja deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
