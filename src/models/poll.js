const mongoose = require('mongoose');

const pollSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    questions: [{
        questionText: { type: String, required: true },
        options: [{ type: String, required: true }] // Array of possible answer strings
    }],
    responses: [{
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        answers: [{
            questionIndex: Number,
            optionIndex: Number
        }]
    }]
}, {
    timestamps: true
});

const Poll = mongoose.model('Poll', pollSchema);
module.exports = Poll;