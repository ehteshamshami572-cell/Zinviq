import type { FieldErrors, Resolver } from 'react-hook-form';
import { contactFormSchema, type ContactFormData } from './contact-schema';

/**
 * Minimal resolver for Zod v4.
 *
 * `@hookform/resolvers` v3 was written against Zod v3 and throws on a Zod v4
 * `ZodError` instead of returning field errors. This resolver uses the v4
 * `safeParse` result directly so invalid submissions render inline messages.
 */
export const contactResolver: Resolver<ContactFormData> = async (values) => {
  const result = contactFormSchema.safeParse(values);

  if (result.success) {
    return { values: result.data, errors: {} };
  }

  const errors: FieldErrors<ContactFormData> = {};

  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (typeof field !== 'string') continue;
    if (errors[field as keyof ContactFormData]) continue;
    errors[field as keyof ContactFormData] = {
      type: issue.code,
      message: issue.message,
    };
  }

  return { values: {}, errors };
};
