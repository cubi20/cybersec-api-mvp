import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listIncidents, getIncident, createIncident, updateIncident, deleteIncident } from '../controllers/incidents.controller.js';

const router = Router();

router.get('/', listIncidents);
router.get('/:id', getIncident);
router.post('/', authRequired, createIncident);
router.patch('/:id', authRequired, updateIncident);
router.delete('/:id', authRequired, deleteIncident);

export default router;