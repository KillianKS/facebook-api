const express = require('express');
const threadController = require('../controllers/threadController');
const router = express.Router();

router.post('/', (req, res) => threadController.createThread(req, res));
router.get('/:id', (req, res) => threadController.getThread(req, res));
router.put('/:id', (req, res) => threadController.updateThread(req, res));
router.delete('/:id', (req, res) => threadController.deleteThread(req, res));
router.post('/:id/messages', (req, res) => threadController.addMessage(req, res)); // New route for messages

module.exports = router;