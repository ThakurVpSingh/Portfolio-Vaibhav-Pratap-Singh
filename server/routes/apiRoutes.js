const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

const Experience = require('../models/Experience');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Blog = require('../models/Blog');
const Contact = require('../models/Contact');
const authMiddleware = require('../middleware/authMiddleware');

// ── GET TELEMETRY & DB STATUS ────────────────────────────────────
router.get('/telemetry', async (req, res) => {
  const dbState = mongoose.connection.readyState;
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  
  const projectsCount = await Project.countDocuments().catch(() => 0);
  const experienceCount = await Experience.countDocuments().catch(() => 0);
  const contactCount = await Contact.countDocuments().catch(() => 0);
  const blogsCount = await Blog.countDocuments().catch(() => 0);

  res.json({
    success: true,
    server: 'Node.js / Express v4.19',
    database: `MongoDB (${states[dbState] || 'Unknown'})`,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
    metrics: {
      projects: projectsCount,
      experiences: experienceCount,
      messages: contactCount,
      blogs: blogsCount
    }
  });
});

// ── EXPERIENCES API ────────────────────────────────────────────────
router.get('/experience', async (req, res) => {
  try {
    const list = await Experience.find().sort({ order: 1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/experience', authMiddleware, async (req, res) => {
  try {
    const exp = new Experience(req.body);
    await exp.save();
    res.json({ success: true, data: exp });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── PROJECTS API ──────────────────────────────────────────────────
router.get('/projects', async (req, res) => {
  try {
    const list = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/projects', authMiddleware, async (req, res) => {
  try {
    const proj = new Project(req.body);
    await proj.save();
    res.json({ success: true, data: proj });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── SKILLS API ───────────────────────────────────────────────────
router.get('/skills', async (req, res) => {
  try {
    const list = await Skill.find().sort({ order: 1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── BLOGS API ────────────────────────────────────────────────────
router.get('/blogs', async (req, res) => {
  try {
    const list = await Blog.find().sort({ publishedAt: -1 });
    res.json({ success: true, data: list });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/blogs', authMiddleware, async (req, res) => {
  try {
    const blog = new Blog(req.body);
    await blog.save();
    res.json({ success: true, data: blog });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// ── CONTACT FORM SUBMISSION ──────────────────────────────────────
router.post('/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All form fields are required.' });
    }

    const newMsg = new Contact({
      name,
      email,
      subject,
      message,
      ipAddress: req.ip
    });

    await newMsg.save();
    res.json({ success: true, message: 'Message persisted in MongoDB successfully!', data: newMsg });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/contact/messages', authMiddleware, async (req, res) => {
  try {
    const msgs = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: msgs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
