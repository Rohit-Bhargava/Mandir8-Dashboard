const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  devotee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Devotee',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  donationType: {
    type: String,
    enum: ['General', 'Pooja', 'Festival', 'Construction', 'Education', 'Food', 'Other'],
    default: 'General'
  },
  paymentMethod: {
    type: String,
    enum: ['Cash', 'Card', 'UPI', 'Net Banking', 'Cheque'],
    required: true
  },
  transactionId: {
    type: String
  },
  purpose: {
    type: String
  },
  donationDate: {
    type: Date,
    default: Date.now
  },
  receiptNumber: {
    type: String,
    unique: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Completed', 'Failed'],
    default: 'Completed'
  },
  taxExemptionCertificate: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Generate receipt number before saving
donationSchema.pre('save', async function(next) {
  if (!this.receiptNumber) {
    const count = await mongoose.model('Donation').countDocuments();
    this.receiptNumber = `REC-${new Date().getFullYear()}-${String(count + 1).padStart(6, '0')}`;
  }
  next();
});

module.exports = mongoose.model('Donation', donationSchema);
