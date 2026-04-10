const express = require('express');
const router = express.Router();
const Devotee = require('../models/Devotee');

// Get all devotees
router.get('/', async (req, res) => {
  try {
    const devotees = await Devotee.find().sort({ createdAt: -1 });
    res.json(devotees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single devotee
router.get('/:id', async (req, res) => {
  try {
    const devotee = await Devotee.findById(req.params.id);
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee not found' });
    }
    res.json(devotee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create devotee
router.post('/', async (req, res) => {
  const devotee = new Devotee(req.body);
  
  try {
    const newDevotee = await devotee.save();
    res.status(201).json(newDevotee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update devotee
router.put('/:id', async (req, res) => {
  try {
    const devotee = await Devotee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee not found' });
    }
    
    res.json(devotee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete devotee
router.delete('/:id', async (req, res) => {
  try {
    const devotee = await Devotee.findByIdAndDelete(req.params.id);
    
    if (!devotee) {
      return res.status(404).json({ message: 'Devotee not found' });
    }
    
    res.json({ message: 'Devotee deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
