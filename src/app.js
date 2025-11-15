const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

const pollRoutes = require('./routes/pollRoutes.js')
app.use("/api", pollRoutes);

module.exports = app;   