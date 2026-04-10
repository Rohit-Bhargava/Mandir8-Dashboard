const mongoose = require('mongoose');

const darshanSchema = new mongoose.Schema({
  templeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Temple',
    required: true
  },
  devoteeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Devotee',
    required: true
  },
  darshanType: {
    type: String,
    enum: ['General', 'Special', 'VIP', 'Abhishekam', 'Archana'],
    default: 'General'
  },
  bookingDate: {
    type: Date,
    required: true
  },
  timeSlot: {
    type: String,
    required: true
  },
  numberOfPeople: {
    type: Number,
    default: 1,
    min: 1
  },
  amount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  paymentStatus: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed', 'Refunded'],
    default: 'Pending'
  },
  transactionId: String,
  notes: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Darshan', darshanSchema);
