const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// --- DATA MOCK ----
let lines = [
  { id: 1, name: "Ligne A", stops: ["Station 1", "Station 2", "Station 3"] },
  { id: 2, name: "Ligne B", stops: ["Station 4", "Station 5"] }
];

/* ===========================
    ROUTES REST API
=========================== */

/** GET ALL LINES */
app.get('/api/transport/lines', (req, res) => {
  res.json(lines);
});

/** GET LINE BY ID */
app.get('/api/transport/lines/:id', (req, res) => {
  const l = lines.find(x => x.id === Number(req.params.id));
  if (!l) return res.status(404).json({ error: "Line not found" });
  res.json(l);
});

/** CREATE NEW LINE */
app.post('/api/transport/lines', (req, res) => {
  const newLine = {
    id: lines.length + 1,
    name: req.body.name,
    stops: req.body.stops || []
  };
  lines.push(newLine);
  res.status(201).json(newLine);
});

/** UPDATE LINE */
app.put('/api/transport/lines/:id', (req, res) => {
  const index = lines.findIndex(x => x.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Line not found" });

  lines[index] = { ...lines[index], ...req.body };
  res.json(lines[index]);
});

/** DELETE LINE */
app.delete('/api/transport/lines/:id', (req, res) => {
  const id = Number(req.params.id);
  lines = lines.filter(x => x.id !== id);
  res.status(204).end();
});

/** GET SCHEDULE */
app.get('/api/transport/lines/:id/schedule', (req, res) => {
  const schedule = [
    { time: "08:00", status: "on time" },
    { time: "09:00", status: "delayed" }
  ];
  res.json({ lineId: req.params.id, schedule });
});

/** TRANSPORT STATUS BY ZONE */
app.get('/api/transport/status', (req, res) => {
  const zone = req.query.zone || "center";
  res.json({
    zone,
    status: "normal",
    detail: "No major delays"
  });
});
/* ===========================
      SIMPLE TRAFFIC INFO
=========================== */

const simpleTraffic = {
  center:  { level: "medium", message: "Quelques ralentissements" },
  north:   { level: "high",   message: "Fort trafic" },
  south:   { level: "low",    message: "Trafic fluide" },
  east:    { level: "low",    message: "Route dégagée" },
  west:    { level: "medium", message: "Circulation modérée" }
};

/**
 
GET - Simple traffic info
Example:
/api/traffic?zone=center*/
app.get('/api/traffic', (req, res) => {
  const zone = req.query.zone;

  if (!zone || !simpleTraffic[zone]) {
    return res.status(400).json({
      error: "Zone invalide. Zones disponibles : center, north, south, east, west"
    });
  }

  res.json({
    zone,
    traffic: simpleTraffic[zone].level,
    message: simpleTraffic[zone].message
  });
});
/* ===========================
    START SERVER
=========================== */
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Transport REST Service running on port ${port}`);
});
