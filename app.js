// /server/app.js
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // For parsing JSON bodies

const API_KEY = '248a6817'; // Replace with your external API key
const PORT = 5000;

// Fetch movies data (example with TMDB)
app.get('/api/movies', async (req, res) => {
  try {
    const response = await axios.get(`http://www.ombdapi.com/?i=tt3896198&apikey=248a6817`, {
      params: { api_key: API_KEY, language: 'en-US', page: 1 }
    });
    res.json(response.data.results);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching movies' });
  }
});

// Fetch restaurant data (if needed, similar route)
// app.get('/api/restaurants', ...)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});