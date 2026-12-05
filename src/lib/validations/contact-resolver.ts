import type { FieldErrors, Resolver } from 'react-hook-form';
import { contactFormSchema, type ContactFormData } from './contact-schema';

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
