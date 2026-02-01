import { z } from 'zod';
import { insertReputationSchema, reputations } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  reputation: {
    leaderboard: {
      method: 'GET' as const,
      path: '/api/reputation/leaderboard',
      input: z.object({
        metric: z.enum(['notoriety', 'heat', 'citizenRep']).default('notoriety'),
        limit: z.coerce.number().default(10),
        guildId: z.string().optional(), // Optional, defaults to env.MAIN_SERVER_ID
      }).optional(),
      responses: {
        200: z.object({
          entries: z.array(z.custom<typeof reputations.$inferSelect>()),
        }),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/reputation/:userId',
      responses: {
        200: z.custom<typeof reputations.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    // We keep mutation routes internal to the bot for now, 
    // or we could expose them if we wanted a web admin panel later.
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ReputationResponse = z.infer<typeof api.reputation.get.responses[200]>;
export type LeaderboardQuery = z.infer<typeof api.reputation.leaderboard.input>;
