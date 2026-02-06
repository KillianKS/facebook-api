const Event = require('../models/event');

class EventController {
    async createEvent(req, res) {
        try {
            const event = new Event(req.body);
            await event.save();
            res.status(201).json(event);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getEvent(req, res) {
        try {
            const event = await Event.findById(req.params.id).populate('organizers').populate('participants');
            if (!event) {
                return res.status(404).json({ error: 'Event not found' });
            }
            res.status(200).json(event);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateEvent(req, res) {
        try {
            const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!event) {
                return res.status(404).json({ error: 'Event not found' });
            }
            res.status(200).json(event);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deleteEvent(req, res) {
        try {
            const event = await Event.findByIdAndDelete(req.params.id);
            if (!event) {
                return res.status(404).json({ error: 'Event not found' });
            }
            res.status(200).json({ message: 'Event deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new EventController();