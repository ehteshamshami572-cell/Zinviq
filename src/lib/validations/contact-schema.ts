import { z } from 'zod';

function isValidWebsite(value: string): boolean {
  if (!value) return true;
  const candidate = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.') && !parsed.hostname.startsWith('.');
  } catch {
    return false;
  }
}

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: 'Please enter your full name (at least 2 characters).' })
    .max(80, { message: 'Name cannot exceed 80 characters.' }),
  email: z
    .string()
    .trim()
    .email({ message: 'Please enter a valid email address.' })
    .max(160, { message: 'Email cannot exceed 160 characters.' }),
  websiteUrl: z
    .string()
    .trim()
    .max(200, { message: 'Website URL cannot exceed 200 characters.' })
    .refine(isValidWebsite, {
      message: 'Please enter a valid website URL (for example, https://yourstore.com).',
    })
    .optional()
    .or(z.literal('')),
  serviceRequired: z.enum(
    [
      'shopify-development',
      'wordpress-development',
      'seo-ranking',
      'digital-marketing',
      'not-sure',
      'full-growth-stack',
    ],
    { error: 'Please select what you need help with.' }
  ),
  monthlyBudget: z
    .enum(['5K_TO_10K', '10K_TO_25K', '25K_TO_50K', 'ABOVE_50K'])
    .optional(),
  currentStage: z
    .enum([
      'SCALING_EXISTING_BRAND',
      'LAUNCHING_NEW_STORE',
      'MIGRATION_OR_REDESIGN',
      'NEED_MORE_TRAFFIC_SALES',
    ])
    .optional(),
  message: z
    .string()
    .trim()
    .max(2500, { message: 'Message cannot exceed 2500 characters.' })
    .optional()
    .or(z.literal('')),
  company: z.string().max(100).optional(),
  formLoadedAt: z.number().int().positive(),
  captchaToken: z.string().max(4096).optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
