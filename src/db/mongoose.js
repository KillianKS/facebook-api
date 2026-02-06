const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
    try {
        let uri = process.env.MONGODB_URI;

        console.log('Attempting to connect to Remote MongoDB...');
        // Set a short timeout for the remote connection
        try {
            await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 5000 // 5 seconds timeout
            });
            console.log('Connected to Remote MongoDB successfully');
            return;
        } catch (err) {
            console.warn('Remote connection failed (likely IP whitelist issue).');
            console.warn('Falling back to In-Memory Database for local testing...');
        }

        // Fallback to In-Memory
        const mongod = await MongoMemoryServer.create({
            instance: {
                startupTimeout: 60000,
            },
            binary: {
                version: '6.0.0'
            }
        });
        const memoryUri = mongod.getUri();

        console.log('Starting In-Memory MongoDB...');
        await mongoose.connect(memoryUri);

        console.log('Connected to In-Memory MongoDB successfully');
        console.log(`Connection URI: ${memoryUri}`);
        console.log('NOTE: Data will be lost when the server stops.');

    } catch (error) {
        console.error('Fatal Database connection error:', error);
        process.exit(1);
    }
};

module.exports = connectDB;
