require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./db/mongoose');
const userRoutes = require('./routes/userRoutes');
const eventRoutes = require('./routes/eventRoutes');
const groupRoutes = require('./routes/groupRoutes');
const threadRoutes = require('./routes/threadRoutes');
const albumRoutes = require('./routes/albumRoutes');
const pollRoutes = require('./routes/pollRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const authMiddleware = require('./middlewares/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Middleware
app.use(bodyParser.json());
// app.use(authMiddleware); // Uncomment when auth is fully set up or valid tokens are available

// Routes
app.use('/api/users', userRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/threads', threadRoutes);
app.use('/api/albums', albumRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/tickets', ticketRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});