const express = require('express');
const mongoose = require('mongoose');
const Property = require('../models/Property');
const validateProperty = require('../validation');

const router = express.Router();
const fields = ['name', 'type', 'city', 'area', 'rent', 'food', 'utilities', 'deposit', 'status', 'notes'];

function propertyData(body) {
  const data = {};
  for (const field of fields) data[field] = body[field];
  return data;
}

// GET: read all saved properties, newest first.
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: 'Could not load properties.' });
  }
});

// POST: add a new property.
router.post('/', async (req, res) => {
  const message = validateProperty(req.body);
  if (message) return res.status(400).json({ message });

  try {
    const property = await Property.create(propertyData(req.body));
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: 'Could not save the property.' });
  }
});

// PUT: update the property selected by its MongoDB ID.
router.put('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID.' });
  }
  const message = validateProperty(req.body);
  if (message) return res.status(400).json({ message });

  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found.' });

    // Only the fields from the form can be edited.
    for (const field of fields) property[field] = req.body[field];

    await property.save();
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: 'Could not update the property.' });
  }
});

// DELETE: remove one saved property.
router.delete('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID.' });
  }

  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found.' });
    res.json({ message: 'Property deleted.' });
  } catch (error) {
    res.status(500).json({ message: 'Could not delete the property.' });
  }
});

module.exports = router;

