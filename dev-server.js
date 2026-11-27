require('dotenv').config({ path: '.env.local' });
require('dotenv').config({ path: '.env.local' });

const express = require('express');
const { createServer } = require('http');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/src', express.static(path.join(__dirname, 'src')));

// crude routing for api
app.use('/api/room', require('./api/room'));
app.use('/api/cleanup', require('./api/cleanup'));
app.use('/api/feedback', require('./api/feedback'));
app.use('/api/health', require('./api/health'));

app.get('/{*path}', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('running on ' + PORT));
