const express = require('express');
const router = express.Router();
const multer = require('multer');
const Client = require('../models/Client');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage: storage });

router.post('/', upload.single('image'), async (req, res) => {
  const { name, description, designation } = req.body;
  const image = req.file.path;

  const newClient = new Client({
    name,
    description,
    designation,
    image,
  });

  try {
    const savedClient = await newClient.save();
    res.json(savedClient);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
