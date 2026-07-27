const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  repoUrl: { type: String, required: true },
  tags: [{ type: String }],
  imageUrl: { type: String, required: true },
  featured: { type: Boolean, default: false },
  category: { type: String, default: 'FullStack MERN' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Project', ProjectSchema);
