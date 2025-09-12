const express = require('express');
const router = express.Router();
const db = require('../db');

// Search donors by blood type & location
router.get('/', (req, res) => {
  const { blood_type, location } = req.query;
  const sql = "SELECT * FROM donors WHERE LOWER(blood_type) = LOWER(?) AND LOWER(location) LIKE LOWER(?)";
  db.query(sql, [blood_type, `%${location}%`], (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

module.exports = router;
