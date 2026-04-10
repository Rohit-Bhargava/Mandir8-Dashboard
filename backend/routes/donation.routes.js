const express = require('express');
const router = express.Router();
const Donation = require('../models/Donation');

// Get all donations
router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find()
      .populate('devotee', 'firstName lastName email')
      .sort({ donationDate: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single donation
router.get('/:id', async (req, res) => {
  try {
    const donation = await Donation.findById(req.params.id)
      .populate('devotee', 'firstName lastName email phone address');
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get donations by devotee
router.get('/devotee/:devoteeId', async (req, res) => {
  try {
    const donations = await Donation.find({ devotee: req.params.devoteeId })
      .sort({ donationDate: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create donation
router.post('/', async (req, res) => {
  const donation = new Donation(req.body);
  
  try {
    const newDonation = await donation.save();
    const populatedDonation = await Donation.findById(newDonation._id)
      .populate('devotee', 'firstName lastName email');
    res.status(201).json(populatedDonation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update donation
router.put('/:id', async (req, res) => {
  try {
    const donation = await Donation.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('devotee', 'firstName lastName email');
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    
    res.json(donation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get donation statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalDonations = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      {
        $group: {
          _id: null,
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);
    
    const byType = await Donation.aggregate([
      { $match: { status: 'Completed' } },
      {
        $group: {
          _id: '$donationType',
          total: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      }
    ]);
    
    res.json({
      total: totalDonations[0] || { total: 0, count: 0 },
      byType
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete donation
router.delete('/:id', async (req, res) => {
  try {
    const donation = await Donation.findByIdAndDelete(req.params.id);
    
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    
    res.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
