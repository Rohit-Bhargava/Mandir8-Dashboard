// Sample Panchang Data for February 2026
// This file contains sample data that can be used to populate the database

const samplePanchangData = [
  {
    date: "2026-02-13",
    hinduDate: {
      vikramSamvat: 2082,
      shakaSamvat: 1947,
      month: "Magha",
      paksha: "Krishna",
      tithi: {
        name: "Chaturdashi",
        startTime: "00:00",
        endTime: "23:15"
      }
    },
    nakshatra: {
      name: "Purva Bhadrapada",
      startTime: "00:00",
      endTime: "22:45",
      deity: "Aja Ekapada",
      characteristics: "Associated with transformation and spiritual awakening"
    },
    yoga: {
      name: "Siddha",
      startTime: "06:30",
      endTime: "next day 06:15"
    },
    karana: {
      name: "Vanija",
      startTime: "12:00",
      endTime: "23:15"
    },
    celestial: {
      sunrise: "07:05",
      sunset: "18:25",
      moonrise: "04:30",
      moonset: "16:45",
      sunRashi: "Aquarius",
      moonRashi: "Pisces"
    },
    muhurta: {
      abhijitMuhurta: {
        start: "12:30",
        end: "13:15"
      },
      amritKaal: [
        {
          start: "08:30",
          end: "10:15"
        }
      ],
      brahmaKaal: [
        {
          start: "06:30",
          end: "07:15"
        }
      ]
    },
    inauspicious: {
      rahuKaal: {
        start: "15:00",
        end: "16:30"
      },
      yamaghantKaal: {
        start: "09:45",
        end: "11:15"
      },
      gulikai: {
        start: "13:30",
        end: "15:00"
      },
      durMuhurtam: [
        {
          start: "11:45",
          end: "12:30"
        }
      ]
    },
    festivals: [],
    vrat: {
      isVratDay: false
    },
    additionalInfo: {
      masam: "Magha",
      ritu: "Shishira (Winter)",
      direction: "North"
    },
    location: {
      city: "Default",
      timezone: "Asia/Kolkata"
    }
  },
  {
    date: "2026-02-14",
    hinduDate: {
      vikramSamvat: 2082,
      shakaSamvat: 1947,
      month: "Magha",
      paksha: "Krishna",
      tithi: {
        name: "Amavasya",
        startTime: "00:00",
        endTime: "21:30"
      }
    },
    nakshatra: {
      name: "Uttara Bhadrapada",
      startTime: "00:00",
      endTime: "21:15",
      deity: "Ahir Budhnya",
      characteristics: "Associated with wisdom and cosmic mysteries"
    },
    yoga: {
      name: "Sadhya",
      startTime: "06:15",
      endTime: "next day 05:30"
    },
    karana: {
      name: "Shakuni",
      startTime: "10:00",
      endTime: "21:30"
    },
    celestial: {
      sunrise: "07:04",
      sunset: "18:26",
      moonrise: "05:15",
      moonset: "17:30",
      sunRashi: "Aquarius",
      moonRashi: "Aquarius"
    },
    muhurta: {
      abhijitMuhurta: {
        start: "12:30",
        end: "13:15"
      },
      amritKaal: [
        {
          start: "07:30",
          end: "09:00"
        }
      ]
    },
    inauspicious: {
      rahuKaal: {
        start: "13:45",
        end: "15:15"
      },
      yamaghantKaal: {
        start: "10:30",
        end: "12:00"
      },
      gulikai: {
        start: "12:00",
        end: "13:30"
      }
    },
    festivals: [
      {
        name: "Mauni Amavasya",
        type: "Major",
        description: "A sacred day for taking a holy dip and observing silence",
        rituals: [
          "Take holy bath in sacred rivers",
          "Observe silence (Maun Vrat)",
          "Charity and donations",
          "Meditation and prayers"
        ]
      }
    ],
    vrat: {
      isVratDay: true,
      vratName: "Mauni Amavasya Vrat",
      vratType: "Amavasya",
      rules: "Observe complete silence, take holy bath, and perform puja"
    },
    additionalInfo: {
      masam: "Magha",
      ritu: "Shishira (Winter)",
      direction: "West"
    },
    location: {
      city: "Default",
      timezone: "Asia/Kolkata"
    }
  },
  {
    date: "2026-02-22",
    hinduDate: {
      vikramSamvat: 2082,
      shakaSamvat: 1947,
      month: "Phalguna",
      paksha: "Shukla",
      tithi: {
        name: "Ashtami",
        startTime: "00:00",
        endTime: "20:45"
      }
    },
    nakshatra: {
      name: "Pushya",
      startTime: "05:30",
      endTime: "next day 04:15",
      deity: "Brihaspati",
      characteristics: "Most auspicious nakshatra for all activities"
    },
    yoga: {
      name: "Shubha",
      startTime: "08:15",
      endTime: "next day 07:30"
    },
    karana: {
      name: "Baalava",
      startTime: "09:00",
      endTime: "20:45"
    },
    celestial: {
      sunrise: "07:00",
      sunset: "18:30",
      moonrise: "12:30",
      moonset: "01:15",
      sunRashi: "Aquarius",
      moonRashi: "Cancer"
    },
    muhurta: {
      abhijitMuhurta: {
        start: "12:30",
        end: "13:15"
      },
      amritKaal: [
        {
          start: "14:30",
          end: "16:15"
        }
      ],
      brahmaKaal: [
        {
          start: "06:30",
          end: "07:15"
        }
      ]
    },
    inauspicious: {
      rahuKaal: {
        start: "09:00",
        end: "10:30"
      },
      yamaghantKaal: {
        start: "14:15",
        end: "15:45"
      },
      gulikai: {
        start: "07:30",
        end: "09:00"
      }
    },
    festivals: [],
    vrat: {
      isVratDay: false
    },
    additionalInfo: {
      masam: "Phalguna",
      ritu: "Shishira (Winter)",
      direction: "East"
    },
    location: {
      city: "Default",
      timezone: "Asia/Kolkata"
    }
  },
  {
    date: "2026-03-01",
    hinduDate: {
      vikramSamvat: 2082,
      shakaSamvat: 1947,
      month: "Phalguna",
      paksha: "Shukla",
      tithi: {
        name: "Purnima",
        startTime: "00:00",
        endTime: "22:15"
      }
    },
    nakshatra: {
      name: "Hasta",
      startTime: "03:45",
      endTime: "next day 02:30",
      deity: "Savitar (Sun God)",
      characteristics: "Favorable for new beginnings and skilled work"
    },
    yoga: {
      name: "Brahma",
      startTime: "07:00",
      endTime: "next day 06:15"
    },
    karana: {
      name: "Vishti",
      startTime: "11:00",
      endTime: "22:15"
    },
    celestial: {
      sunrise: "06:55",
      sunset: "18:32",
      moonrise: "18:30",
      moonset: "06:45",
      sunRashi: "Pisces",
      moonRashi: "Virgo"
    },
    muhurta: {
      abhijitMuhurta: {
        start: "12:30",
        end: "13:15"
      },
      amritKaal: [
        {
          start: "16:30",
          end: "18:15"
        }
      ]
    },
    inauspicious: {
      rahuKaal: {
        start: "10:30",
        end: "12:00"
      },
      yamaghantKaal: {
        start: "15:00",
        end: "16:30"
      },
      gulikai: {
        start: "09:00",
        end: "10:30"
      }
    },
    festivals: [
      {
        name: "Phalguna Purnima",
        type: "Purnima",
        description: "Full moon day in Phalguna month, marks the end of winter season",
        rituals: [
          "Holy bath in sacred rivers",
          "Full moon puja",
          "Satyanarayan Katha",
          "Charity and donations"
        ]
      },
      {
        name: "Holi",
        type: "Major",
        description: "Festival of colors celebrating the victory of good over evil",
        rituals: [
          "Holika Dahan (bonfire)",
          "Playing with colors",
          "Singing and dancing",
          "Sweets and festive foods"
        ]
      }
    ],
    vrat: {
      isVratDay: true,
      vratName: "Purnima Vrat",
      vratType: "Purnima",
      rules: "Fast during day, break fast after moonrise with puja"
    },
    additionalInfo: {
      masam: "Phalguna",
      ritu: "Shishira (Winter)",
      direction: "South"
    },
    location: {
      city: "Default",
      timezone: "Asia/Kolkata"
    }
  }
];

module.exports = samplePanchangData;

/* 
HOW TO USE THIS DATA:

1. In your terminal, navigate to the backend directory
2. Create a script to load this data:

   const mongoose = require('mongoose');
   const Panchaang = require('./models/Panchaang');
   const sampleData = require('./samplePanchangData');
   
   mongoose.connect('your_mongodb_uri')
     .then(async () => {
       for (const data of sampleData) {
         await Panchaang.create(data);
       }
       console.log('Sample data loaded successfully');
       process.exit(0);
     });

3. Or use the bulk endpoint:
   POST http://localhost:5000/api/panchaang/bulk
   Body: [paste the array content here]
*/
