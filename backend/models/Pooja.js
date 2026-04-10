const mongoose = require('mongoose');

const poojaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  deity: {
    type: String,
    required: true
  },
  duration: {
    type: Number, // in minutes
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  requirements: [{
    item: String,
    quantity: String
  }],
  benefits: {
    type: String
  },
  category: {
    type: String,
    enum: ['Daily', 'Weekly', 'Monthly', 'Special', 'Festival'],
    default: 'Special'
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Pooja', poojaSchema);
