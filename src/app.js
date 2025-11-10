import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { rateLimiter } from './middleware/rateLimit.js';
import { errorHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/health.routes.js';
import authRoutes from './routes/auth.routes.js';
import incidentsRoutes from './routes/incidents.routes.js';
import alertsRoutes from './routes/alerts.routes.js';
import openapi from './docs/openapi.json' with { type: 'json' };

export function createApp() {
  const app = express();

  // Middlewares base
  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));
  app.use(rateLimiter);

  // Rutas
  app.use('/health', healthRoutes);
  app.use('/auth', authRoutes);
  app.use('/incidents', incidentsRoutes);
  app.use('/alerts', alertsRoutes);

  // Docs
  app.use('/docs', swaggerUi.serve, swaggerUi.setup(openapi));

  // 404
  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  // Handler de errores
  app.use(errorHandler);

  return app;
}