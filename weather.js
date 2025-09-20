const express = require('express')
const cors = require('cors')
const axios = require('axios')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

// API KEY from .env
const API_KEY = process.env.WEATHER_API_KEY

// Route to get weather
app.post('/getWeather', async (req, res) => {
  try {
    const { city } = req.body
    if (!city) {
      return res.status(400).json({ message: "City name required" })
    }

    // Step 1: Get lat & lon from geocoding API
    const geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct`, {
      params: {
        q: city,
        limit: 1,
        appid: API_KEY
      }
    })

    if (geoRes.data.length === 0) {
      return res.status(404).json({ message: "City/Village not found" })
    }

    const { lat, lon } = geoRes.data[0]

    // Step 2: Get weather using lat & lon
    const weatherRes = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
      params: {
        lat,
        lon,
        appid: API_KEY,
        units: "metric"
      }
    })

    return res.json(weatherRes.data)

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: "Error fetching weather data" })
  }
})

// Correct
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
