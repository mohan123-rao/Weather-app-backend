import axios from "axios";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const { city } = req.body;
    if (!city) {
      return res.status(400).json({ message: "City name required" });
    }

    const API_KEY = process.env.WEATHER_API_KEY;

    // Step 1: get lat/lon
    const geoRes = await axios.get(`https://api.openweathermap.org/geo/1.0/direct`, {
      params: { q: city, limit: 1, appid: API_KEY }
    });

    if (geoRes.data.length === 0) {
      return res.status(404).json({ message: "City/Village not found" });
    }

    const { lat, lon } = geoRes.data[0];

    // Step 2: get weather
    const weatherRes = await axios.get(`https://api.openweathermap.org/data/2.5/weather`, {
      params: { lat, lon, appid: API_KEY, units: "metric" }
    });

    return res.status(200).json(weatherRes.data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching weather data" });
  }
}
