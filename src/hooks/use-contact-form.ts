'use client';

import { useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, ContactFormData } from '@/lib/validations/contact-schema';
import { useApiMutation } from './use-api';
import { useToast } from '@/components/ui/toast';
import { EVENTS, pushEvent } from '@/lib/analytics';

interface ApiResponse {
  success: boolean;
  message: string;
  inquiryId?: string;
}

function getDefaultValues(): ContactFormData {
  return {
    name: '',
    email: '',
    websiteUrl: '',
    serviceRequired: 'shopify-development',
    message: '',
    company: '',
    formLoadedAt: Date.now(),
    captchaToken: '',
  };
}

function normalizeUrlInput(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function useContactForm() {
  const { addToast } = useToast();
  const submittedForm = useRef<ContactFormData | null>(null);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: getDefaultValues(),
    mode: 'onTouched',
  });

  const { mutate, isLoading, isSuccess, isError, error, reset } = useApiMutation<
    ApiResponse,
    ContactFormData
  >(
    async (formData, signal) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        signal,
      });

      const json = await response.json();
      if (!response.ok) {
        throw new Error(json.message || 'Submission failed. Please try again.');
      }
      return json;
    },
    {
      onSuccess: (data) => {
        pushEvent(EVENTS.generateLead, {
          value: 1,
          currency: 'USD',
          service_needed: submittedForm.current?.serviceRequired || 'unknown',
          form_location: 'contact_section',
        });
        form.reset(getDefaultValues());
        addToast({
          type: 'success',
          title: 'Audit request received',
          description: data.message,
        });
      },
      onError: (errMsg) => {
        addToast({
          type: 'error',
          title: 'Unable to send request',
          description: errMsg,
        });
      },
    }
  );

  const onSubmit = form.handleSubmit(async (data) => {
    const normalized: ContactFormData = {
      ...data,
      websiteUrl: normalizeUrlInput(data.websiteUrl),
    };
    submittedForm.current = normalized;
    await mutate(normalized);
  });

  return {
    form,
    onSubmit,
    isLoading,
    isSuccess,
    isError,
    error,
    resetSubmission: reset,
  };
}
