const express = require('express');
const rateLimit = require('express-rate-limit');
const db = require('../db');

const router = express.Router();

// Rate limit for submission: 5 per hour per IP
const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: 'Too many review submissions from this IP',
});

// GET /api/reviews — все опубликованные отзывы
router.get('/', (req, res) => {
  const query = 'SELECT id, username, stars, service, text, response, created_at FROM reviews WHERE status = ? ORDER BY created_at DESC';

  db.all(query, ['published'], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows || []);
  });
});

// POST /api/reviews — отправить новый отзыв (модерируется)
router.post('/', submitLimiter, (req, res) => {
  const { username, stars, service, text } = req.body;

  if (!username || !stars || !service || !text) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (typeof stars !== 'number' || stars < 1 || stars > 5) {
    return res.status(400).json({ error: 'Stars must be 1–5' });
  }

  if (typeof text !== 'string' || text.length < 10 || text.length > 2000) {
    return res.status(400).json({ error: 'Text must be 10–2000 characters' });
  }

  const query = 'INSERT INTO reviews (username, stars, service, text) VALUES (?, ?, ?, ?)';
  const params = [username.slice(0, 100), stars, service.slice(0, 200), text];

  db.run(query, params, function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ id: this.lastID, message: 'Review submitted for moderation' });
  });
});

module.exports = router;
