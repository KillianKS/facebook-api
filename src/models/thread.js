const mongoose = require('mongoose');

const threadSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Group'
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    },
    messages: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Message'
    }]
}, {
    timestamps: true
});

// Ensure a thread is linked to EITHER a group OR an event, but not both (validation logic in controller or pre-save)
threadSchema.pre('save', function (next) {
    if ((this.group && this.event) || (!this.group && !this.event)) {
        return next(new Error('Thread must be associated with either a Group or an Event, not neither or both.'));
    }
    next();
});

const Thread = mongoose.model('Thread', threadSchema);
module.exports = Thread;