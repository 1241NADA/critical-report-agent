// orchestrator/src/index.js
const express = require('express');
const axios = require('axios');
const soapRequest = require('easy-soap-request');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3005;

// Hosts (utilise 127.0.0.1 pour éviter problèmes IPv6 sur Windows)
const REST_HOST = process.env.REST_HOST || 'http://127.0.0.1:3001';
const SOAP_HOST = process.env.SOAP_HOST || 'http://127.0.0.1:3002/wsdl'; // endpoint base for SOAP; WSDL at ...?wsdl
const GRAPHQL_HOST = process.env.GRAPHQL_HOST || 'http://127.0.0.1:4000/graphql';
const GRPC_HOST = process.env.GRPC_HOST || '127.0.0.1:50051';

//
// --- gRPC client setup (Emergency) ---
//
const PROTO_PATH = path.join(__dirname, '..', 'grpc-emergency', 'proto', 'emergency.proto');
// Try to load proto — if file isn't there, handle gracefully
let grpcClient = null;
try {
  const packageDef = protoLoader.loadSync(PROTO_PATH, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
  });
  const grpcObj = grpc.loadPackageDefinition(packageDef);
  const emergencyPackage = grpcObj.emergency;
  grpcClient = new emergencyPackage.EmergencyService(
    GRPC_HOST + ':50051'.includes(':') ? GRPC_HOST + ':50051' : `${GRPC_HOST}:50051`,
    grpc.credentials.createInsecure()
  );
} catch (err) {
  console.warn('gRPC proto load failed (ok if running locally without proto):', err.message);
  // grpcClient remains null — we'll check before using
}

//
// Helper: call SOAP getAQI
//
async function callSoapGetAQI(zone) {
  // build simple SOAP envelope matching your SOAP service operations (adjust operation name/namespace if different)
  const url = SOAP_HOST.replace(/\/wsdl$/, '/wsdl'); // use provided value
  const xml = `<?xml version="1.0" encoding="utf-8"?>
  <soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                 xmlns:xsd="http://www.w3.org/2001/XMLSchema"
                 xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
    <soap:Body>
      <getAQI xmlns="http://tempuri.org/">
        <zone>${zone}</zone>
      </getAQI>
    </soap:Body>
  </soap:Envelope>`;

  const headers = {
    'Content-Type': 'text/xml;charset=UTF-8',
    'soapAction': 'getAQI'
  };

  try {
    const { response } = await soapRequest({ url, headers, xml, timeout: 5000 });
    const { body, statusCode } = response;
    // Very basic parse: try to extract <aqi>number</aqi> or similar. Adjust according to your SOAP response.
    const match = body.match(/<aqi>(.*?)<\/aqi>/i);
    if (match) {
      return { aqi: parseInt(match[1], 10), raw: body, ok: true };
    }
    // fallback: if no aqi tag, return raw
    return { aqi: null, raw: body, ok: true };
  } catch (err) {
    return { error: err.message || String(err) };
  }
}

//
// Helper: call GraphQL zoneInfo
//
async function callGraphqlZoneInfo(zone) {
  try {
    const resp = await axios.post(GRAPHQL_HOST, {
      query: `query ZoneInfo($z: String!) {
        zoneInfo(zone: $z) {
          zone
          pollution { aqi pm25 }
          transports { line nextDepartures status }
        }
      }`,
      variables: { z: zone }
    }, { timeout: 5000 });
    return resp.data;
  } catch (err) {
    return { error: err.message || String(err) };
  }
}

//
// Endpoint: plan-route
//
app.get('/plan-route', async (req, res) => {
  const zone = req.query.zone || 'CentreVille';
  try {
    // 1) SOAP: get AQI
    const soapRes = await callSoapGetAQI(zone);
    // If soapRes.error, we'll fallback to GraphQL or a default
    let aqi = soapRes && soapRes.aqi;
    if (!aqi) {
      // 1.b) fallback to GraphQL zoneInfo.pollution.aqi
      const gql = await callGraphqlZoneInfo(zone);
      if (gql && gql.data && gql.data.zoneInfo && gql.data.zoneInfo.pollution) {
        aqi = gql.data.zoneInfo.pollution.aqi;
      }
    }

    // 2) REST: get lines and traffic
    let lines = [];
    let traffic = {};
    try {
      const r1 = await axios.get(`${REST_HOST}/lines`, { timeout: 4000 });
      lines = r1.data || [];
    } catch (err) {
      lines = [];
    }
    try {
      const r2 = await axios.get(`${REST_HOST}/traffic`, { timeout: 4000 });
      traffic = r2.data || {};
    } catch (err) {
      traffic = {};
    }

    // 3) Build recommendation
    let recommendedAction = 'OK';
    if (typeof aqi === 'number') {
      if (aqi > 150) recommendedAction = 'Danger: éviter la zone';
      else if (aqi > 100) recommendedAction = 'Pollution élevée: préférer alternatives';
      else recommendedAction = 'Air acceptable';
    } else {
      recommendedAction = 'AQI non disponible — vérifier manuellement';
    }

    // 4) Response
    res.json({
      zone,
      aqi,
      recommendedAction,
      lines,
      traffic,
      soapRaw: soapRes && soapRes.raw ? undefined : undefined // kept for debugging if needed
    });
  } catch (err) {
    console.error('orchestrator /plan-route error', err.message || err);
    res.status(500).json({ error: 'orchestration failed', details: String(err) });
  }
});

//
// Endpoint: report incident -> uses gRPC ReportIncident
//
app.post('/report-incident', async (req, res) => {
  const { type, location, description } = req.body || {};
  if (!type || !location) return res.status(400).json({ error: 'type and location required' });

  if (!grpcClient) {
    return res.status(500).json({ error: 'gRPC client not configured' });
  }

  // build request payload matching proto
  const payload = { type: String(type), location: String(location), description: String(description || '') };

  grpcClient.ReportIncident(payload, (err, response) => {
    if (err) {
      console.error('gRPC ReportIncident error:', err.message || err);
      return res.status(500).json({ error: 'gRPC call failed', details: err.message || String(err) });
    }
    res.json({ grpcResponse: response });
  });
});

//
// Health
//
app.get('/health', (req, res) => res.json({ status: 'UP', services: { rest: REST_HOST, soap: SOAP_HOST, graphql: GRAPHQL_HOST, grpc: GRPC_HOST } }));

//
// Start
//
app.listen(PORT, () => {
  console.log(`Orchestrator started on http://0.0.0.0:${PORT}`);
  console.log({ REST_HOST, SOAP_HOST, GRAPHQL_HOST, GRPC_HOST });
});
