import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const presetOption = z.object({ label: z.string(), value: z.string() });
const quickLoad = z.object({ label: z.string(), values: z.record(z.string()) });

const prompts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/prompts' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['VMS', 'AppSec', 'CSPM', 'SOC', 'GRC', 'Executive']),
    summary: z.string(),
    roles: z.array(z.string()),
    testedModels: z.array(z.string()),
    lastVerified: z.string(),
    redactionWarning: z.string(),
    variables: z.array(z.string()),
    presets: z.record(z.array(presetOption)).optional(),
    quickLoads: z.array(quickLoad).optional(),
    untrustedInputVar: z.string().optional(),
    sampleOutput: z.string().optional(),
    outputFormat: z.string(),
  }),
});

export const collections = { prompts };
