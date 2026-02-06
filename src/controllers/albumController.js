const Album = require('../models/album');
const Photo = require('../models/photo');
const Comment = require('../models/comment');

class AlbumController {
    async createAlbum(req, res) {
        try {
            const album = new Album(req.body);
            await album.save();
            res.status(201).json(album);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getAlbum(req, res) {
        try {
            const album = await Album.findById(req.params.id).populate('photos');
            if (!album) return res.status(404).json({ error: 'Album not found' });
            res.status(200).json(album);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateAlbum(req, res) {
        try {
            const album = await Album.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!album) return res.status(404).json({ error: 'Album not found' });
            res.status(200).json(album);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deleteAlbum(req, res) {
        try {
            const album = await Album.findByIdAndDelete(req.params.id);
            if (!album) return res.status(404).json({ error: 'Album not found' });
            res.status(200).json({ message: 'Album deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Add Photo to Album
    async addPhoto(req, res) {
        try {
            const { url, description, uploadedBy } = req.body;
            const albumId = req.params.id;

            const photo = new Photo({
                url,
                description,
                album: albumId,
                uploadedBy
            });
            await photo.save();

            await Album.findByIdAndUpdate(albumId, { $push: { photos: photo._id } });
            res.status(201).json(photo);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Add Comment to Photo (helper method, logic could be here or separate controller)
    async addCommentToPhoto(req, res) {
        try {
            const { photoId } = req.params;
            const { content, authorId } = req.body;

            const comment = new Comment({
                content,
                author: authorId,
                photo: photoId
            });
            await comment.save();

            await Photo.findByIdAndUpdate(photoId, { $push: { comments: comment._id } });
            res.status(201).json(comment);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new AlbumController();