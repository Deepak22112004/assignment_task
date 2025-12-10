const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const projectsRouter = require('./routes/projects');
const clientsRouter = require('./routes/clients');
const contactsRouter = require('./routes/contacts');
const newsletterRouter = require('./routes/newsletter');

app.use('/api/projects', projectsRouter);
app.use('/api/clients', clientsRouter);
app.use('/api/contacts', contactsRouter);
app.use('/api/newsletter', newsletterRouter);

const start = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/flipr', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

start();

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
