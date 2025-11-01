import { z } from 'zod';

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development','staging','production']).default('development'),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url(),
  REDIS_URL: z.string().url(),
  JWT_SECRET: z.string().min(16),
  MEILI_HOST: z.string().url(),
  MEILI_KEY: z.string().optional(),
});
export type Env = z.infer<typeof EnvSchema>;
