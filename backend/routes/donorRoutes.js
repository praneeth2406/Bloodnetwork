const express = require('express');
const router = express.Router();
const db = require('../db');

// Register a new donor
router.post('/register', (req, res) => {
  const { name, blood_type, location, phone } = req.body;
  const sql = "INSERT INTO donors (name, blood_type, location, phone) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, blood_type, location, phone], (err, result) => {
    if (err) throw err;
    res.json({ message: 'Donor Registered Successfully' });
  });
});

module.exports = router;
