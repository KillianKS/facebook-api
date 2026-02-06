const express = require('express');
const userController = require('../controllers/userController');
const router = express.Router();

router.post('/', (req, res) => userController.createUser(req, res));
router.get('/:id', (req, res) => userController.getUser(req, res));
router.put('/:id', (req, res) => userController.updateUser(req, res));
router.delete('/:id', (req, res) => userController.deleteUser(req, res));

module.exports = router;