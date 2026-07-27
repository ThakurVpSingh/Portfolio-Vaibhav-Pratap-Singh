const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  role: { type: String, required: true },
  specialization: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  period: { type: String, required: true },
  responsibilities: [{ type: String }],
  technologies: [{ type: String }],
  colorTheme: { type: String, default: 'cy' },
  order: { type: Number, default: 0 }
});

module.exports = mongoose.model('Experience', ExperienceSchema);
