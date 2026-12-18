import { z } from 'zod';
import { PORTFOLIO_CONFIG } from './portfolio.ts';

export const portfolioConfigSchema = z.object({
  roleLabel: z.literal('Backend-focused Full-Stack Developer'),
  identity: z.object({
    name: z.string().min(1),
    shortName: z.string().min(1),
    monogram: z.string().min(2).max(4),
    roleLabel: z.literal('Backend-focused Full-Stack Developer'),
    location: z.string().min(1),
    city: z.string().min(1),
    region: z.string().min(1),
    countryCode: z.string().length(2),
    timezone: z.string().min(1),
    timezoneChip: z.string().min(1),
    availability: z.object({
      status: z.string().min(1),
      noticePeriod: z.string().min(1),
      location: z.string().min(1),
      formatted: z.string().min(1),
    }),
    workAuth: z.object({
      nationality: z.string().min(1),
      treaty: z.string().min(1),
      summary: z.string().min(1),
    }),
    email: z.string().email(),
    phone: z.string().min(1),
    github: z.string().url(),
    githubHandle: z.string().min(1),
    linkedin: z.string().url(),
    domain: z.string().url(),
    resumeUrl: z.string().startsWith('/'),
    portraitPath: z.string().startsWith('/'),
  }),
  site: z.object({
    url: z.string().url(),
    name: z.string().min(1),
    title: z.string().max(70),
    description: z.string().min(70).max(155),
    ogAlt: z.string().min(10),
    ogStackSummary: z.string().min(5),
  }),
  bio: z.object({
    heroPitch: z.string().min(20).max(200),
    aboutParagraphs: z.tuple([z.string(), z.string(), z.string()]),
    identityFocus: z.array(z.string()).min(3),
  }),
});

export function validatePortfolioConfig() {
  return portfolioConfigSchema.parse(PORTFOLIO_CONFIG);
}
