const express = require('express');
const eventController = require('../controllers/eventController');
const router = express.Router();

router.post('/', (req, res) => eventController.createEvent(req, res));
router.get('/:id', (req, res) => eventController.getEvent(req, res));
router.put('/:id', (req, res) => eventController.updateEvent(req, res));
router.delete('/:id', (req, res) => eventController.deleteEvent(req, res));

module.exports = router;