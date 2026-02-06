const Thread = require('../models/thread');
const Message = require('../models/message');

class ThreadController {
    // Create a new thread
    async createThread(req, res) {
        try {
            const { title, groupId, eventId } = req.body;

            // Validation logic is also in the model pre-save, but good to have here too
            if ((groupId && eventId) || (!groupId && !eventId)) {
                return res.status(400).json({ error: 'Thread must be linked to EITHER a Group OR an Event, not both/neither.' });
            }

            const threadData = { title };
            if (groupId) threadData.group = groupId;
            if (eventId) threadData.event = eventId;

            const thread = new Thread(threadData);
            await thread.save();
            res.status(201).json(thread);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Get a thread with its messages
    async getThread(req, res) {
        try {
            const thread = await Thread.findById(req.params.id)
                .populate('messages')
                .populate('group')
                .populate('event');

            if (!thread) {
                return res.status(404).json({ error: 'Thread not found' });
            }
            res.status(200).json(thread);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateThread(req, res) {
        try {
            const thread = await Thread.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!thread) return res.status(404).json({ error: 'Thread not found' });
            res.status(200).json(thread);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deleteThread(req, res) {
        try {
            const thread = await Thread.findByIdAndDelete(req.params.id);
            if (!thread) return res.status(404).json({ error: 'Thread not found' });
            res.status(200).json({ message: 'Thread deleted' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Add a message to a thread
    async addMessage(req, res) {
        try {
            const { content, authorId } = req.body;
            const threadId = req.params.id;

            const message = new Message({
                content,
                author: authorId, // Assuming passed in body or req.user.id
                thread: threadId
            });
            await message.save();

            // Link message to thread
            await Thread.findByIdAndUpdate(threadId, { $push: { messages: message._id } });

            res.status(201).json(message);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = new ThreadController();