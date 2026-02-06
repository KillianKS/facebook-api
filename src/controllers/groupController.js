const Group = require('../models/group');

class GroupController {
    async createGroup(req, res) {
        try {
            const group = new Group(req.body);
            await group.save();
            res.status(201).json(group);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getGroup(req, res) {
        try {
            const group = await Group.findById(req.params.id).populate('members').populate('admins');
            if (!group) {
                return res.status(404).json({ error: 'Group not found' });
            }
            res.status(200).json(group);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    async updateGroup(req, res) {
        try {
            const group = await Group.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
            if (!group) {
                return res.status(404).json({ error: 'Group not found' });
            }
            res.status(200).json(group);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async deleteGroup(req, res) {
        try {
            const group = await Group.findByIdAndDelete(req.params.id);
            if (!group) {
                return res.status(404).json({ error: 'Group not found' });
            }
            res.status(200).json({ message: 'Group deleted successfully' });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new GroupController();