const Poll = require('../models/poll');

class PollController {
    async createPoll(req, res) {
        try {
            const poll = new Poll(req.body);
            await poll.save();
            res.status(201).json(poll);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getPoll(req, res) {
        try {
            const poll = await Poll.findById(req.params.id);
            if (!poll) return res.status(404).json({ error: 'Poll not found' });
            res.status(200).json(poll);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async answerPoll(req, res) {
        try {
            const { userId, answers } = req.body; // answers: [{ questionIndex, optionIndex }]
            const pollId = req.params.id;

            const poll = await Poll.findById(pollId);
            if (!poll) return res.status(404).json({ error: 'Poll not found' });

            // Check if user already answered (optional based on requirements, but good practice)
            const existingResponse = poll.responses.find(r => r.user.toString() === userId);
            if (existingResponse) {
                return res.status(400).json({ error: 'User already answered this poll' });
            }

            poll.responses.push({ user: userId, answers });
            await poll.save();
            res.status(200).json(poll);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Standard Update/Delete omitted for brevity, but can be added if needed
}

module.exports = new PollController();