const mongoose = require('mongoose');

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, enum: ['tech', 'career', 'tips'], default: 'tech' },
  author: { type: String, default: 'Vaibhav Pratap Singh' },
  publishedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Blog', BlogSchema);
