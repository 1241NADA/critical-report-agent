const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { request, gql } = require('graphql-request');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3005;

// --- Endpoints des services dépendants ---
const REST_TRANSPORT_BASE = process.env.REST_TRANSPORT_BASE || 'http://localhost:3000';
const GRAPHQL_BASE = process.env.GRAPHQL_BASE || 'http://localhost:4000/';

/* -----------------------------
   ROUTE PRINCIPALE : /plan-route
----------------------------- */
app.get('/plan-route', async (req, res) => {
  try {
    const zone = req.query.zone || 'CentreVille';
    const desiredLine = req.query.line || null;

    // 1) Appel GraphQL pour récupérer la pollution
    const query = gql`
      query ($z: String!) {
        zoneInfo(zone: $z) {
          zone
          pollution {
            aqi
            pm25
          }
        }
      }
    `;
    const gqlResp = await request(GRAPHQL_BASE, query, { z: zone });
    const pollution = gqlResp.zoneInfo ? gqlResp.zoneInfo.pollution : null;
    const aqi = pollution ? pollution.aqi : null;

    // 2) Appel REST pour récupérer les lignes
    const linesResp = await axios.get(`${REST_TRANSPORT_BASE}/api/transport/lines`);
    const lines = linesResp.data || [];

    let selectedLineInfo = null;
    if (desiredLine) {
      const line = lines.find(l => l.name === desiredLine || l.id == desiredLine);
      if (line) {
        const schedResp = await axios.get(`${REST_TRANSPORT_BASE}/api/transport/lines/${line.id}/schedule`);
        selectedLineInfo = { line, schedule: schedResp.data.schedule || schedResp.data };
      }
    }

    // 3) Logique métier : AQI > 100 => éviter la zone
    let recommendedAction = 'OK';
    if (aqi && aqi > 100) {
      recommendedAction = "Eviter la zone : qualité de l'air mauvaise";
    }

    // 4) Construire la réponse finale
    res.json({
      zone,
      pollution,
      recommendedAction,
      availableLines: lines,
      selectedLine: selectedLineInfo
    });
  } catch (err) {
    console.error('Orchestrator error:', err.message || err);
    res.status(500).json({ error: "Erreur d'orchestration", details: err.message || err });
  }
});

/* -----------------------------
   Health check
----------------------------- */
app.get('/health', (req, res) => res.json({ status: 'UP' }));

/* -----------------------------
   Route racine (optionnelle)
----------------------------- */
app.get('/', (req, res) => {
  res.send('Orchestrator running! Utilise /plan-route ou /health.');
});

/* -----------------------------
   Lancement du serveur
----------------------------- */
app.listen(PORT, () => {
  console.log(`Orchestrator running on http://localhost:${PORT}`);
});
