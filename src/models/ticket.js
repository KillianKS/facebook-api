const mongoose = require('mongoose');

// Schema for the Type of Ticket (defined by Organizer)
const ticketTypeSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: Number,
        required: true,
        min: 0
    },
    sold: {
        type: Number,
        default: 0
    }
});

const TicketType = mongoose.model('TicketType', ticketTypeSchema);

// Schema for a Purchased Ticket
const ticketSchema = new mongoose.Schema({
    ticketType: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TicketType',
        required: true
    },
    user: {
        // If the buyer is a registered user
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    buyerData: {
        lastName: { type: String, required: true },
        firstName: { type: String, required: true },
        address: { type: String, required: true }
    },
    purchaseDate: {
        type: Date,
        default: Date.now
    }
});

const Ticket = mongoose.model('Ticket', ticketSchema);

module.exports = { TicketType, Ticket };