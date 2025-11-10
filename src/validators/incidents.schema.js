import { z } from 'zod';

export const incidentCreateSchema = z.object({
  title: z.string().min(3),
  severity: z.enum(['low', 'medium', 'high', 'critical']),
  source: z.string().min(2),
  description: z.string().min(5),
  indicators: z.array(z.string()).default([])
});

export const incidentUpdateSchema = incidentCreateSchema.partial();