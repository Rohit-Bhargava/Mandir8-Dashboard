const express = require('express');
const router = express.Router();
const panchang = require('@ishubhamx/panchangam-js');

// Helper to get Observer (using Lat, Long for New Delhi as default)
const getObserver = (req) => {
  const lat = req.query.lat ? parseFloat(req.query.lat) : parseFloat(process.env.DEFAULT_LAT || 28.6139);
  const lng = req.query.lng ? parseFloat(req.query.lng) : parseFloat(process.env.DEFAULT_LNG || 77.2090);
  const elevation = 0;
  const timezone = 5.5; // IST
  return new panchang.Observer(lat, lng, elevation, timezone);
};

// Helper: map panchang API payload to what the frontend expects
const mapPanchangToResponse = (p, date) => {
  return {
    date: date,
    hinduDate: {
      month: p.masa?.name || '',
      paksha: p.paksha || '',
      tithi: p.hinduDate?.tithi || (p.tithis && p.tithis[0]) || null,
      samvat: p.samvat?.vikram || ''
    },
    nakshatra: p.nakshatras && p.nakshatras[0] ? {
      name: p.nakshatras[0].name,
      endTime: new Date(p.nakshatras[0].endTime).toLocaleTimeString()
    } : null,
    yoga: p.yogas && p.yogas[0] ? {
      name: p.yogas[0].name,
      endTime: new Date(p.yogas[0].endTime).toLocaleTimeString()
    } : null,
    karana: p.karanas && p.karanas[0] ? {
      name: p.karanas[0].name
    } : null,
    celestial: {
      sunrise: p.celestial?.sunrise ? new Date(p.celestial.sunrise).toLocaleTimeString() : new Date(p.sunSign?.startTime || Date.now()).toLocaleTimeString(),
      sunset: p.celestial?.sunset ? new Date(p.celestial.sunset).toLocaleTimeString() : new Date(p.sunSign?.endTime || Date.now() + 86400000).toLocaleTimeString()
    },
    // Adding muhurta data for future use
    muhurta: {
      abhijit: p.abhijitMuhurta,
      brahma: p.brahmaMuhurta
    },
    festivals: p.festivals || []
  };
};

// Get panchang for today
router.get('/today', (req, res) => {
  try {
    const today = new Date();
    const observer = getObserver(req);
    const p = panchang.getPanchangam(today, observer);
    
    // Quick celestial fetch (sunrise/sunset)
    p.celestial = {
        sunrise: panchang.getSunrise(today, observer),
        sunset: panchang.getSunset(today, observer)
    };
    
    res.json(mapPanchangToResponse(p, today));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get panchang for specific date
router.get('/date/:date', (req, res) => {
  try {
    const date = new Date(req.params.date);
    const observer = getObserver(req);
    const p = panchang.getPanchangam(date, observer);
    
    p.celestial = {
        sunrise: panchang.getSunrise(date, observer),
        sunset: panchang.getSunset(date, observer)
    };

    res.json(mapPanchangToResponse(p, date));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all upcoming festivals (next 30 days)
router.get('/festivals/upcoming', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const observer = getObserver(req);
    const today = new Date();
    
    // This is a naive implementation: scanning next 30 days for festivals
    const festivals = [];
    for(let i=0; i<30; i++) {
        const d = new Date(today.getTime() + i * 24*60*60*1000);
        const p = panchang.getPanchangam(d, observer);
        if (p.festivals && p.festivals.length > 0) {
            p.festivals.forEach(f => {
                festivals.push({
                    date: d,
                    name: f.name,
                    type: f.type,
                    description: f.description || ''
                });
            });
        }
    }
    
    res.json(festivals.slice(0, limit));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get auspicious muhurtas (Choghadiya) for a date
router.get('/muhurta/:date', (req, res) => {
  try {
    const date = new Date(req.params.date);
    const observer = getObserver(req);
    const p = panchang.getPanchangam(date, observer);
    
    res.json({
      date: date,
      choghadiya: p.choghadiya,
      gowri: p.gowri,
      abhijitMuhurta: p.abhijitMuhurta,
      brahmaMuhurta: p.brahmaMuhurta,
      rahuKalam: panchang.calculateRahuKalam ? panchang.calculateRahuKalam(date, observer) : null
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
