require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { nanoid } = require('nanoid');
const ShortUrl = require('./models/ShortUrl');

const app = express();

// Middlewares
app.use(express.json());
app.use(
  cors({
    origin: '*', // dev ke liye open, production me origin restrict kar dena
  })
);

const PORT = process.env.PORT || 5000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

// DB connect
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

// Helper: URL validation
function isValidHttpUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (err) {
    return false;
  }
}

// POST /api/shorten
app.post('/api/shorten', async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== 'string') {
      return res.status(400).json({ error: 'URL is required' });
    }

    if (!isValidHttpUrl(url)) {
      return res.status(400).json({ error: 'Invalid URL. Only http/https allowed.' });
    }

    // Optional: check if already exists
    let existing = await ShortUrl.findOne({ originalUrl: url });
    if (existing) {
      return res.json({
        code: existing.code,
        shortUrl: `${BASE_URL}/${existing.code}`,
        originalUrl: existing.originalUrl,
        clicks: existing.clicks,
        createdAt: existing.createdAt,
      });
    }

    const code = nanoid(7);

    const shortUrl = await ShortUrl.create({
      code,
      originalUrl: url,
    });

    return res.status(201).json({
      code: shortUrl.code,
      shortUrl: `${BASE_URL}/${shortUrl.code}`,
      originalUrl: shortUrl.originalUrl,
      clicks: shortUrl.clicks,
      createdAt: shortUrl.createdAt,
    });
  } catch (err) {
    console.error('Error in /api/shorten:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// GET /:code -> redirect
app.get('/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const doc = await ShortUrl.findOne({ code });
    if (!doc) {
      return res.status(404).json({ error: 'Not found' });
    }

    doc.clicks += 1;
    await doc.save();

    return res.redirect(302, doc.originalUrl);
  } catch (err) {
    console.error('Error in GET /:code:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/stats/:code
app.get('/api/stats/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const doc = await ShortUrl.findOne({ code });

    if (!doc) {
      return res.status(404).json({ error: 'Not found' });
    }

    return res.json({
      code: doc.code,
      originalUrl: doc.originalUrl,
      clicks: doc.clicks,
      createdAt: doc.createdAt,
    });
  } catch (err) {
    console.error('Error in /api/stats/:code:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
