const express = require('express');
const pollController = require('../controllers/pollController');
const router = express.Router();

router.post('/', (req, res) => pollController.createPoll(req, res));
router.get('/:id', (req, res) => pollController.getPoll(req, res));
router.post('/:id/answer', (req, res) => pollController.answerPoll(req, res)); // New route for answering

module.exports = router;