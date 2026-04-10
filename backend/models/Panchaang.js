const mongoose = require('mongoose');

const panchaangSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true
  },
  // Hindu calendar date
  hinduDate: {
    vikramSamvat: Number,
    shakaSamvat: Number,
    month: {
      type: String,
      required: true
    },
    paksha: {
      type: String,
      enum: ['Shukla', 'Krishna'],
      required: true
    },
    tithi: {
      name: String,
      startTime: String,
      endTime: String
    }
  },
  // Nakshatra (constellation)
  nakshatra: {
    name: {
      type: String,
      required: true
    },
    startTime: String,
    endTime: String,
    deity: String,
    characteristics: String
  },
  // Yoga
  yoga: {
    name: {
      type: String,
      required: true
    },
    startTime: String,
    endTime: String
  },
  // Karana
  karana: {
    name: {
      type: String,
      required: true
    },
    startTime: String,
    endTime: String
  },
  // Sun and Moon positions
  celestial: {
    sunrise: {
      type: String,
      required: true
    },
    sunset: {
      type: String,
      required: true
    },
    moonrise: String,
    moonset: String,
    sunRashi: String,  // Sun's zodiac sign
    moonRashi: String  // Moon's zodiac sign
  },
  // Auspicious times
  muhurta: {
    abhijitMuhurta: {
      start: String,
      end: String
    },
    amritKaal: [{
      start: String,
      end: String
    }],
    brahmaKaal: [{
      start: String,
      end: String
    }]
  },
  // Inauspicious times
  inauspicious: {
    rahuKaal: {
      start: String,
      end: String
    },
    yamaghantKaal: {
      start: String,
      end: String
    },
    gulikai: {
      start: String,
      end: String
    },
    durMuhurtam: [{
      start: String,
      end: String
    }]
  },
  // Festivals and special days
  festivals: [{
    name: String,
    type: {
      type: String,
      enum: ['Major', 'Minor', 'Fast', 'Ekadashi', 'Amavasya', 'Purnima', 'Other']
    },
    description: String,
    rituals: [String]
  }],
  // Vrat (fasting) information
  vrat: {
    isVratDay: {
      type: Boolean,
      default: false
    },
    vratName: String,
    vratType: String,
    rules: String
  },
  // Additional information
  additionalInfo: {
    masam: String,      // Month name
    ritu: String,       // Season
    chandramana: String,
    direction: String,  // Auspicious direction of the day
    panchaK: String
  },
  // Location-specific data
  location: {
    city: {
      type: String,
      default: 'Default'
    },
    latitude: Number,
    longitude: Number,
    timezone: String
  }
}, {
  timestamps: true
});

// Index for faster date queries
panchaangSchema.index({ date: 1 });
panchaangSchema.index({ 'hinduDate.month': 1, 'hinduDate.paksha': 1 });
panchaangSchema.index({ 'festivals.name': 1 });

module.exports = mongoose.model('Panchaang', panchaangSchema);
