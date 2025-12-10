const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.post('/', async (req, res) => {
  const { fullName, email, mobileNumber, city } = req.body;

  const newContact = new Contact({
    fullName,
    email,
    mobileNumber,
    city,
  });

  try {
    const savedContact = await newContact.save();
    res.json(savedContact);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
