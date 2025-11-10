import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listAlerts, createAlert } from '../controllers/alerts.controller.js';

const router = Router();

router.get('/', listAlerts);
router.post('/', authRequired, createAlert);

export default router;