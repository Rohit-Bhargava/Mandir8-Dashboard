const express = require('express');
const router = express.Router();
const templeController = require('../controllers/temple.controller');

// Temple CRUD routes
router.get('/', templeController.getAllTemples);
router.get('/search', templeController.searchTemples);
router.get('/:id', templeController.getTempleById);
router.post('/', templeController.createTemple);
router.put('/:id', templeController.updateTemple);
router.delete('/:id', templeController.deleteTemple);

module.exports = router;
