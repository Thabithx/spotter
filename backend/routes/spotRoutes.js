const express = require('express');
const router = express.Router();
const Spot = require('../models/spotModel');

router.get('/', async (req, res) => {
  try {
    const spots = await Spot.find()
      .sort({ rating: -1 })
      .limit(6);
    res.json(spots);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
