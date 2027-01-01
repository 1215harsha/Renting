const express = require('express');
const cors = require('cors');
const path = require('path');
const propertyRoutes = require('./routes/properties');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ message: 'Renting API is running.' }));
app.use('/api/properties', propertyRoutes);
app.use('/api', (req, res) => res.status(404).json({ message: 'API route not found.' }));

// Serve the built React application when running with npm start.
app.use(express.static(path.join(__dirname, '../client/dist')));

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON request.' });
  }
  res.status(500).json({ message: 'Something went wrong.' });
});

module.exports = app;
