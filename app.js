const express = require('express');
const bodyParser = require('body-parser');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Routes
app.use('/api', studentRoutes);

// Khởi chạy server
app.listen(port, () => {
    console.log(`Server đang chạy tại http://localhost:${port}`);
});