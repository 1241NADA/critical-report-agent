const express = require("express");
const app = express();

// Données météo simulées par zone
const weatherData = {
  "North Zone": { temperature: 22, condition: "Sunny", humidity: 45, alert: "None" },
  "South Zone": { temperature: 18, condition: "Rainy", humidity: 80, alert: "Flood warning" },
  "East Zone": { temperature: 25, condition: "Cloudy", humidity: 50, alert: "None" },
  "West Zone": { temperature: 20, condition: "Windy", humidity: 60, alert: "High wind warning" }
};

// Endpoint REST pour récupérer la météo par zone
app.get("/weather/:zone", (req, res) => {
  const zone = req.params.zone;
  if (weatherData[zone]) {
    res.json(weatherData[zone]);
  } else {
    res.status(404).json({ error: "Zone inconnue" });
  }
});

// Endpoint pour toutes les zones
app.get("/weather", (req, res) => res.json(weatherData));

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Weather REST service running on port ${PORT}`);
});
