// rest-mobility/src/index.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3001;

/**
 * Base "DB" in-memory pour l'exemple.
 
 */
let lines = [
  { id: '1', name: 'Ligne 1', stops: ['Gare Centrale', 'Place A', 'Université'] },
  { id: '2', name: 'Ligne 2', stops: ['Aéroport', 'Hôtel Ville', 'Marché'] }
];

let schedules = {
  '1': [
    { time: '12:20', destination: 'Gare Centrale' },
    { time: '12:50', destination: 'Université' }
  ],
  '2': [
    { time: '12:30', destination: 'Aéroport' },
    { time: '13:00', destination: 'Marché' }
  ]
};

let traffic = {
  'Ligne 1': { status: 'ok', delayMinutes: 0 },
  'Ligne 2': { status: 'retard', delayMinutes: 7 }
};

/* ---------- Endpoints ---------- */
app.get('/', (req, res) => {
  res.send('REST Mobility API is running');
});

/**
 * GET /lines
 * Liste toutes les lignes
 */
app.get('/lines', (req, res) => {
  res.json(lines);
});

/**
 * GET /lines/:id
 * Détails d'une ligne
 */
app.get('/lines/:id', (req, res) => {
  const line = lines.find(l => l.id === req.params.id);
  if (!line) return res.status(404).json({ error: 'Ligne non trouvée' });
  res.json(line);
});

/**
 * GET /lines/:id/schedule
 * Horaires d'une ligne
 */
app.get('/lines/:id/schedule', (req, res) => {
  const id = req.params.id;
  const schedule = schedules[id];
  if (!schedule) return res.status(404).json({ error: 'Horaires non disponibles' });
  res.json({ lineId: id, nextDepartures: schedule });
});

/**
 * GET /traffic
 * Etat du trafic pour toutes les lignes
 */
app.get('/traffic', (req, res) => {
  res.json(traffic);
});

/**
 * POST /lines
 * Ajouter une nouvelle ligne (CRUD minimal)
 * body: { id, name, stops: [] }
 */
app.post('/lines', (req, res) => {
  const { id, name, stops } = req.body;
  if (!id || !name) return res.status(400).json({ error: 'id et name requis' });
  if (lines.find(l => l.id === id)) return res.status(409).json({ error: 'id déjà existant' });

  const newLine = { id: String(id), name, stops: Array.isArray(stops) ? stops : [] };
  lines.push(newLine);
  schedules[newLine.id] = []; // horaires vides par défaut
  res.status(201).json(newLine);
});

/* Health check */
app.get('/health', (req, res) => res.json({ status: 'UP' }));

app.listen(PORT, () => {
  console.log(`REST Mobility service démarré sur http://localhost:${PORT}`);
});
