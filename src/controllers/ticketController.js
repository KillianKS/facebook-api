const { TicketType, Ticket } = require('../models/ticket');

class TicketController {
    // Create a Ticket Type (Organizer action)
    async createTicketType(req, res) {
        try {
            const ticketType = new TicketType(req.body);
            await ticketType.save();
            res.status(201).json(ticketType);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Buy a Ticket (User action)
    async buyTicket(req, res) {
        try {
            const { ticketTypeId, userId, buyerData } = req.body;

            const ticketType = await TicketType.findById(ticketTypeId);
            if (!ticketType) {
                return res.status(404).json({ error: 'Ticket Type not found' });
            }

            if (ticketType.sold >= ticketType.quantity) {
                return res.status(400).json({ error: 'Tickets sold out' });
            }

            // Create Purchase Record
            const ticket = new Ticket({
                ticketType: ticketTypeId,
                user: userId,
                buyerData
            });
            await ticket.save();

            // Increment sold count
            ticketType.sold += 1;
            await ticketType.save();

            res.status(201).json(ticket);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    async getTicket(req, res) {
        try {
            const ticket = await Ticket.findById(req.params.id).populate('ticketType');
            if (!ticket) return res.status(404).json({ error: 'Ticket not found' });
            res.status(200).json(ticket);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = new TicketController();