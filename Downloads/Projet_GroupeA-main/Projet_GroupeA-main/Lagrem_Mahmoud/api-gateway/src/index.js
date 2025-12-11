// api-gateway/src/index.js
const express = require("express");
const axios = require("axios");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const soap = require("soap");
const config = require("../config");

const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// ---- Rate Limiting ----
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 200,
  })
);

// =====================================
//              HEALTH CHECK
// =====================================
app.get("/health", (req, res) => {
  res.json({
    gateway: "UP",
    services: {
      orchestrator: config.ORCHESTRATOR_URL,
      rest: config.REST_URL,
      soap: config.SOAP_URL,
      graphql: config.GRAPHQL_URL,
      grpc: config.GRPC_URL,
    },
  });
});

// =====================================
//           ORCHESTRATOR (REST)
// =====================================
app.get("/api/plan-route", async (req, res) => {
  try {
    const result = await axios.get(`${config.ORCHESTRATOR_URL}/plan-route`, {
      params: { zone: req.query.zone },
    });
    res.json(result.data);
  } catch (err) {
    res.status(500).json({
      error: "Orchestrator unreachable",
      details: err.message,
    });
  }
});

app.post("/api/report-incident", async (req, res) => {
  try {
    const result = await axios.post(
      `${config.ORCHESTRATOR_URL}/report-incident`,
      req.body
    );
    res.json(result.data);
  } catch (err) {
    res.status(500).json({
      error: "gRPC emergency error",
      details: err.message,
    });
  }
});

// =====================================
//           REST – MOBILITY
// =====================================
app.get("/api/mobility/lines", async (req, res) => {
  try {
    const r = await axios.get(`${config.REST_URL}/lines`);
    res.json(r.data);
  } catch (err) {
    res.status(500).json({ error: "REST Mobility unreachable" });
  }
});

app.get("/api/mobility/lines/:id", async (req, res) => {
  try {
    const r = await axios.get(`${config.REST_URL}/lines/${req.params.id}`);
    res.json(r.data);
  } catch {
    res.status(404).json({ error: "Line not found" });
  }
});

app.get("/api/mobility/lines/:id/schedule", async (req, res) => {
  try {
    const r = await axios.get(
      `${config.REST_URL}/lines/${req.params.id}/schedule`
    );
    res.json(r.data);
  } catch {
    res.status(500).json({ error: "Schedule unavailable" });
  }
});

// traffic endpoint
app.get("/api/mobility/traffic", async (req, res) => {
  try {
    const r = await axios.get(`${config.REST_URL}/traffic`);
    res.json(r.data);
  } catch {
    res.status(500).json({ error: "Traffic API unreachable" });
  }
});

// =====================================
//           SOAP – AIR QUALITY
// =====================================

// fabrique client SOAP
const getSoapClient = async () => {
  const url = `${config.SOAP_URL}?wsdl`;
  return await soap.createClientAsync(url);
};

// GET AQI
app.get("/api/airquality", async (req, res) => {
  try {
    const zone = req.query.zone || "CentreVille";
    const client = await getSoapClient();
    const [result] = await client.getAQIAsync({ zone });
    res.json(result);
  } catch (err) {
    console.error("SOAP AQI Error:", err.message);
    res.status(500).json({
      error: "Impossible de récupérer AQI",
      details: err.message,
    });
  }
});

// pollutants
app.get("/api/airquality/pollutants", async (req, res) => {
  try {
    const client = await getSoapClient();
    const [result] = await client.getPollutantsAsync({});
    res.json(result);
  } catch (err) {
    console.error("SOAP Pollutants Error:", err.message);
    res.status(500).json({
      error: "Impossible de récupérer les polluants",
      details: err.message,
    });
  }
});

// compare
app.get("/api/airquality/compare", async (req, res) => {
  try {
    const { zoneA, zoneB } = req.query;
    const client = await getSoapClient();
    const [result] = await client.compareZonesAsync({ zoneA, zoneB });
    res.json(result);
  } catch (err) {
    console.error("SOAP Compare Error:", err.message);
    res.status(500).json({
      error: "Impossible de comparer les zones",
      details: err.message,
    });
  }
});

// =====================================
//             GRAPHQL
// =====================================
app.post("/api/graphql", async (req, res) => {
  try {
    const resp = await axios.post(config.GRAPHQL_URL, req.body);
    res.json(resp.data);
  } catch (err) {
    res.status(500).json({
      error: "GraphQL service unreachable",
      details: err.message,
    });
  }
});

// =====================================
//             START SERVER
// =====================================
const PORT = process.env.PORT || 8088;
app.listen(PORT, () => {
  console.log(`API Gateway running on http://127.0.0.1:${PORT}`);
});
