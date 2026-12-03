const express = require('express');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const db = require('../db');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// POST /api/admin/login — вход админа
router.post('/login', (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: 'Missing password' });
  }

  try {
    const isMatch = bcryptjs.compareSync(password, process.env.ADMIN_PASSWORD_HASH);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    const token = jwt.sign({ admin: true }, process.env.JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/admin/reviews — все отзывы (для модерации)
router.get('/reviews', authMiddleware, (req, res) => {
  const query = 'SELECT id, username, stars, service, text, response, status, created_at, published_at FROM reviews ORDER BY created_at DESC';

  db.all(query, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows || []);
  });
});

// PATCH /api/admin/reviews/:id/publish — опубликовать отзыв
router.patch('/reviews/:id/publish', authMiddleware, (req, res) => {
  const { id } = req.params;
  const { response } = req.body;

  if (!id) {
    return res.status(400).json({ error: 'Missing review ID' });
  }

  const updateQuery = 'UPDATE reviews SET status = ?, response = ?, published_at = CURRENT_TIMESTAMP WHERE id = ?';
  db.run(updateQuery, ['published', response || null, id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    const selectQuery = 'SELECT * FROM reviews WHERE id = ?';
    db.get(selectQuery, [id], (err, row) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (!row) {
        return res.status(404).json({ error: 'Review not found' });
      }

      res.json(row);
    });
  });
});

// PATCH /api/admin/reviews/:id/reject — отклонить отзыв
router.patch('/reviews/:id/reject', authMiddleware, (req, res) => {
  const { id } = req.params;

  const updateQuery = 'UPDATE reviews SET status = ? WHERE id = ?';
  db.run(updateQuery, ['rejected', id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    const selectQuery = 'SELECT * FROM reviews WHERE id = ?';
    db.get(selectQuery, [id], (err, row) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      if (!row) {
        return res.status(404).json({ error: 'Review not found' });
      }

      res.json(row);
    });
  });
});

// DELETE /api/admin/reviews/:id — удалить отзыв
router.delete('/reviews/:id', authMiddleware, (req, res) => {
  const { id } = req.params;

  const deleteQuery = 'DELETE FROM reviews WHERE id = ?';
  db.run(deleteQuery, [id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }

    res.json({ message: 'Review deleted' });
  });
});

module.exports = router;
