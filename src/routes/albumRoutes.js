const express = require('express');
const albumController = require('../controllers/albumController');
const router = express.Router();

router.post('/', (req, res) => albumController.createAlbum(req, res));
router.get('/:id', (req, res) => albumController.getAlbum(req, res));
router.put('/:id', (req, res) => albumController.updateAlbum(req, res));
router.delete('/:id', (req, res) => albumController.deleteAlbum(req, res));
router.post('/:id/photos', (req, res) => albumController.addPhoto(req, res)); // New route for adding photos

module.exports = router;