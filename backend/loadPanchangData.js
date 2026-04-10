const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Panchaang = require('./models/Panchaang');
const sampleData = require('./samplePanchangData');

// Load environment variables
dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB Connected Successfully');
  loadSampleData();
})
.catch(err => {
  console.error('MongoDB Connection Error:', err);
  process.exit(1);
});

async function loadSampleData() {
  try {
    console.log('Loading sample Panchang data...');
    
    // Clear existing data (optional)
    // await Panchaang.deleteMany({});
    // console.log('Existing data cleared');
    
    let successCount = 0;
    let skipCount = 0;
    
    for (const data of sampleData) {
      const date = new Date(data.date);
      date.setHours(0, 0, 0, 0);
      
      // Check if data already exists
      const existing = await Panchaang.findOne({ date });
      
      if (existing) {
        console.log(`Skipping ${data.date} - already exists`);
        skipCount++;
        continue;
      }
      
      // Create new entry
      await Panchaang.create(data);
      console.log(`Added Panchang for ${data.date}`);
      successCount++;
    }
    
    console.log('\n========================================');
    console.log('Sample data loading completed!');
    console.log(`Successfully added: ${successCount} entries`);
    console.log(`Skipped (already exists): ${skipCount} entries`);
    console.log('========================================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error loading sample data:', error);
    process.exit(1);
  }
}
