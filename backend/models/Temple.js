const mongoose = require('mongoose');

const templeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  deity: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    country: { type: String, default: 'India' }
  },
  contact: {
    phone: String,
    email: String,
    website: String
  },
  timings: {
    morning: {
      open: String,
      close: String
    },
    evening: {
      open: String,
      close: String
    }
  },
  images: [{
    url: String,
    caption: String
  }],
  festivals: [{
    name: String,
    date: Date,
    description: String
  }],
  priests: [{
    name: String,
    contact: String,
    specialization: String
  }],
  facilities: [String],
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

templeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Temple', templeSchema);
