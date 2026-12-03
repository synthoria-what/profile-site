const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

// Get all certificates
router.get('/', (req, res) => {
  db.all('SELECT id, filename, size, mime_type, created_at FROM certificates ORDER BY created_at DESC', (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch certificates' });
    }
    res.json(rows || []);
  });
});

// Get certificate file by id
router.get('/:id', (req, res) => {
  db.get('SELECT data, mime_type, filename FROM certificates WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch certificate' });
    }

    if (!row) {
      return res.status(404).json({ error: 'Certificate not found' });
    }

    res.set('Content-Type', row.mime_type);
    res.set('Content-Disposition', `inline; filename="${row.filename}"`);
    res.send(row.data);
  });
});

// Upload certificate (admin only)
router.post('/', auth, (req, res) => {
  const { filename, size, data, mimeType } = req.body;

  if (!filename || !size || !data) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const buffer = Buffer.from(data, 'base64');
    db.run(
      'INSERT INTO certificates (filename, size, data, mime_type) VALUES (?, ?, ?, ?)',
      [filename, size, buffer, mimeType || 'image/png'],
      function(err) {
        if (err) {
          console.error(err);
          return res.status(500).json({ error: 'Failed to upload certificate' });
        }
        res.json({ id: this.lastID });
      }
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to upload certificate' });
  }
});

// Delete certificate (admin only)
router.delete('/:id', auth, (req, res) => {
  db.run('DELETE FROM certificates WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete certificate' });
    }
    res.json({ success: true });
  });
});

module.exports = router;
