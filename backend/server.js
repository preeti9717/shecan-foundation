const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ── MongoDB Connection ──
mongoose.connect(process.env.MONGO_URI, { dbName: 'shecan_db' })
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// ── Submission Schema ──
const submissionSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  email:       { type: String, required: true, trim: true, lowercase: true },
  message:     { type: String, required: true, trim: true },
  submittedAt: { type: Date, default: Date.now },
});

const Submission = mongoose.model('Submission', submissionSchema);

// ── POST /api/submit ──
app.post('/api/submit', async (req, res) => {
  const { name, email, message } = req.body;

  // Validation
  if (!name || name.trim().length < 2)
    return res.status(400).json({ error: 'Name must be at least 2 characters.' });
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim()))
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  if (!message || message.trim().length < 10)
    return res.status(400).json({ error: 'Message must be at least 10 characters.' });

  try {
    const submission = new Submission({ name, email, message });
    await submission.save();
    return res.status(201).json({ success: true, message: 'Form Submitted Successfully', id: submission._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// ── GET /api/submissions ──
app.get('/api/submissions', async (req, res) => {
  try {
    const submissions = await Submission.find().sort({ submittedAt: -1 });
    res.json({ total: submissions.length, submissions });
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch submissions.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 She Can Foundation API running on http://localhost:${PORT}`);
});
