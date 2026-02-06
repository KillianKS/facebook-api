const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    icon: {
        type: String
    },
    coverPhoto: {
        type: String
    },
    groupType: {
        type: String,
        enum: ['public', 'private', 'secret'],
        default: 'public'
    },
    allowMemberPublish: {
        type: Boolean,
        default: true
    },
    allowMemberCreateEvent: {
        type: Boolean,
        default: true
    },
    admins: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
}, {
    timestamps: true
});

const Group = mongoose.model('Group', groupSchema);
module.exports = Group;