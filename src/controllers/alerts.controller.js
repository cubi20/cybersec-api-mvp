// Alertas simuladas (demo)
let alerts = [
  { id: 1, type: 'port-scan', severity: 'medium', source: 'fw-01', createdAt: new Date().toISOString() }
];

export function listAlerts(req, res) {
  const { severity } = req.query;
  let data = alerts;
  if (severity) data = data.filter(a => a.severity === severity);
  res.json({ total: data.length, data });
}

export function createAlert(req, res) {
  const { type = 'unknown', severity = 'low', source = 'simulator' } = req.body || {};
  const item = { id: alerts.length ? alerts[alerts.length - 1].id + 1 : 1, type, severity, source, createdAt: new Date().toISOString() };
  alerts.push(item);
  res.status(201).json(item);
}