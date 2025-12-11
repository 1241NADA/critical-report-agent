// gateway/server.js

const express = require("express");
const axios = require("axios");
const cors = require("cors");
const bodyParser = require("body-parser");
const xml2js = require("xml2js");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* ----------------------------------------
   SERVICES URL (corrigés)
-----------------------------------------*/
const TRANSPORT_URL = "http://localhost:3000/api/transport";
const SOAP_URL = "http://localhost:8000/wsdl";
const WEATHER_URL = "http://localhost:3003/weather";
const GRAPHQL_URL = "http://localhost:4000/";
const GRPC_HOST = "localhost:50051"; // ton port gRPC réel

/* ----------------------------------------
   gRPC CLIENT
-----------------------------------------*/
const PROTO_PATH = path.join(__dirname, "emergency.proto");
const packageDef = protoLoader.loadSync(PROTO_PATH);
const grpcObj = grpc.loadPackageDefinition(packageDef);
const emergencyClient = new grpcObj.emergency.EmergencyService(
  GRPC_HOST,
  grpc.credentials.createInsecure()
);

/* ----------------------------------------
     1) TRANSPORT REST
-----------------------------------------*/
app.get("/gateway/transport/lines", async (req, res) => {
  try {
    const r = await axios.get(`${TRANSPORT_URL}/lines`);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Transport lines error" });
  }
});

app.get("/gateway/transport/status", async (req, res) => {
  try {
    const r = await axios.get(`${TRANSPORT_URL}/status`);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Transport status error" });
  }
});

/* ----------------------------------------
     2) SOAP SERVICE (Air Quality)
-----------------------------------------*/
app.get("/gateway/air/aqi", async (req, res) => {
  const zone = req.query.zone || "centre";

  const xml = `
    <soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
      <soap:Body>
        <getAQI xmlns="http://example.com/air">
          <zone>${zone}</zone>
        </getAQI>
      </soap:Body>
    </soap:Envelope>
  `;

  try {
    const response = await axios.post(
      SOAP_URL,
      xml,
      { headers: { "Content-Type": "text/xml" } }
    );

    xml2js.parseString(
      response.data,
      { explicitArray: false },
      (err, result) => {
        if (err) return res.json({ error: "Parse error" });

        const body = result["soap:Envelope"]["soap:Body"];
        const aqiRes = body["getAQIResponse"];
        res.json(aqiRes);
      }
    );
  } catch (e) {
    res.status(500).json({ error: "SOAP error" });
  }
});

/* ----------------------------------------
     3) WEATHER REST
-----------------------------------------*/
app.get("/gateway/weather", async (req, res) => {
  try {
    const r = await axios.get(WEATHER_URL);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Weather list error" });
  }
});

app.get("/gateway/weather/:zone", async (req, res) => {
  try {
    const r = await axios.get(`${WEATHER_URL}/${req.params.zone}`);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Weather zone error" });
  }
});

/* ----------------------------------------
     4) GRAPHQL
-----------------------------------------*/
app.post("/gateway/graphql", async (req, res) => {
  try {
    const r = await axios.post(GRAPHQL_URL, req.body);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "GraphQL error" });
  }
});

/* ----------------------------------------
     5) gRPC Emergency
-----------------------------------------*/
app.post("/gateway/emergency/trigger", (req, res) => {
  const { type, location } = req.body;

  emergencyClient.TriggerEmergency({ type, location }, (err, response) => {
    if (err) return res.status(500).json({ error: "gRPC error" });
    res.json(response);
  });
});

app.get("/gateway/emergencies", (req, res) => {
  emergencyClient.GetEmergencies({}, (err, response) => {
    if (err) return res.status(500).json({ error: "gRPC error" });
    res.json(response.emergencies);
  });
});

/* ----------------------------------------
     6) ORCHESTRATOR
-----------------------------------------*/
app.post("/gateway/orchestrate/trip", async (req, res) => {
  try {
    const r = await axios.post("http://localhost:5000/orchestrate/trip", req.body);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Orchestrator error" });
  }
});

/* ----------------------------------------
     RUN SERVER
-----------------------------------------*/
app.listen(9999, () => {
  console.log("🚀 Gateway running on http://localhost:9999/");
});
