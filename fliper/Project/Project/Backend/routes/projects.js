const express = require('express');
const router = express.Router();
const multer = require('multer');
const Project = require('../models/Project');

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
  const { name, description } = req.body;
  const image = req.file.path;

  const newProject = new Project({
    name,
    description,
    image,
  });

  try {
    const savedProject = await newProject.save();
    res.json(savedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
