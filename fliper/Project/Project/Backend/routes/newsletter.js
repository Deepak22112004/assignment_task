const express = require('express');
const router = express.Router();
const Newsletter = require('../models/Newsletter');

router.post('/', async (req, res) => {
  const { email } = req.body;

  const newSubscription = new Newsletter({
    email,
  });

  try {
    const savedSubscription = await newSubscription.save();
    res.json(savedSubscription);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const subscriptions = await Newsletter.find();
    res.json(subscriptions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
