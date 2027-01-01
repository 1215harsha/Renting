const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  type: { type: String, enum: ['PG', 'Rental'], required: true },
  city: { type: String, required: true, trim: true, maxlength: 60 },
  area: { type: String, required: true, trim: true, maxlength: 100 },
  rent: { type: Number, required: true, min: 0 },
  food: { type: Number, required: true, min: 0 },
  utilities: { type: Number, required: true, min: 0 },
  deposit: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['Considering', 'Shortlisted', 'Visited'], default: 'Considering' },
  notes: { type: String, trim: true, maxlength: 500, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
