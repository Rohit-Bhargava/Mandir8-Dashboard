const express = require('express');
const router = express.Router();
const darshanController = require('../controllers/darshan.controller');

// Darshan booking routes
router.get('/', darshanController.getAllDarshan);
router.get('/:id', darshanController.getDarshanById);
router.post('/', darshanController.createDarshan);
router.put('/:id', darshanController.updateDarshan);
router.patch('/:id/cancel', darshanController.cancelDarshan);
router.get('/devotee/:devoteeId', darshanController.getDarshanByDevotee);
router.get('/temple/:templeId', darshanController.getDarshanByTemple);

module.exports = router;
