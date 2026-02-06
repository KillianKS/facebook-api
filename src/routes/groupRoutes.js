const express = require('express');
const groupController = require('../controllers/groupController');
const router = express.Router();

router.post('/', (req, res) => groupController.createGroup(req, res));
router.get('/:id', (req, res) => groupController.getGroup(req, res));
router.put('/:id', (req, res) => groupController.updateGroup(req, res));
router.delete('/:id', (req, res) => groupController.deleteGroup(req, res));

module.exports = router;