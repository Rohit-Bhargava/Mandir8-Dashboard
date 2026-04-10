const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB Connected Successfully'))
.catch(err => console.error('MongoDB Connection Error:', err));

// Import Routes
const devoteeRoutes = require('./routes/devotee.routes');
const eventRoutes = require('./routes/event.routes');
const donationRoutes = require('./routes/donation.routes');
const poojaRoutes = require('./routes/pooja.routes');
const authRoutes = require('./routes/auth.routes');
const panchaangRoutes = require('./routes/panchaang.routes');

// Use Routes
app.use('/api/devotees', devoteeRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/poojas', poojaRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/panchaang', panchaangRoutes);
// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Mandir Management System API' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: process.env.NODE_ENV === 'development' ? err.message : {} 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
