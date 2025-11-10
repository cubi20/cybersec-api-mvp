import { incidentCreateSchema, incidentUpdateSchema } from '../validators/incidents.schema.js';

// Demo en memoria
let incidents = [
  {
    id: 1,
    title: 'Brute force SSH',
    severity: 'high',
    source: 'IDS-Snort-01',
    description: 'Multiples intentos de login fallidos desde 203.0.113.7',
    indicators: ['203.0.113.7', 'ssh', 'auth-fail'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

export function listIncidents(req, res) {
  const { severity, page = 1, pageSize = 10 } = req.query;
  let data = incidents;
  if (severity) data = data.filter(i => i.severity === severity);
  const start = (Number(page) - 1) * Number(pageSize);
  const paged = data.slice(start, start + Number(pageSize));
  res.json({ total: data.length, page: Number(page), pageSize: Number(pageSize), data: paged });
}

export function getIncident(req, res) {
  const id = Number(req.params.id);
  const item = incidents.find(i => i.id === id);
  if (!item) return res.status(404).json({ error: 'Incidente no encontrado' });
  res.json(item);
}

export function createIncident(req, res, next) {
  try {
    const parsed = incidentCreateSchema.parse(req.body);
    const now = new Date().toISOString();
    const item = { id: incidents.length ? incidents[incidents.length - 1].id + 1 : 1, ...parsed, createdAt: now, updatedAt: now };
    incidents.push(item);
    res.status(201).json(item);
  } catch (err) { next(err); }
}

export function updateIncident(req, res, next) {
  try {
    const id = Number(req.params.id);
    const idx = incidents.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Incidente no encontrado' });
    const parsed = incidentUpdateSchema.parse(req.body);
    incidents[idx] = { ...incidents[idx], ...parsed, updatedAt: new Date().toISOString() };
    res.json(incidents[idx]);
  } catch (err) { next(err); }
}

export function deleteIncident(req, res) {
  const id = Number(req.params.id);
  const before = incidents.length;
  incidents = incidents.filter(i => i.id !== id);
  if (incidents.length === before) return res.status(404).json({ error: 'Incidente no encontrado' });
  res.status(204).send();
}