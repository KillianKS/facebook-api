const express = require('express');
const ticketController = require('../controllers/ticketController');
const router = express.Router();

// Route for Organizer to create a Ticket Type
router.post('/types', (req, res) => ticketController.createTicketType(req, res));
// Route for User to buy a ticket
router.post('/buy', (req, res) => ticketController.buyTicket(req, res));
// Route to get a specific purchased ticket
router.get('/:id', (req, res) => ticketController.getTicket(req, res));

module.exports = router;