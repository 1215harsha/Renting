require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/renting';

async function startServer() {
  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5000 });
    console.log('Connected to MongoDB');
    app.listen(port, () => console.log(`Renting is running at http://localhost:${port}`));
  } catch (error) {
    console.error('Could not start Renting:', error.message);
    process.exitCode = 1;
  }
}

startServer();
