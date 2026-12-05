"use client";

import { useForm } from "react-hook-form";
import type { ContactFormData } from "@/lib/validations/contact-schema";
import { contactResolver } from "@/lib/validations/contact-resolver";
import { useApiMutation } from "./use-api";
import { useToast } from "@/components/ui/toast";
import { EVENTS, pushEvent } from "@/lib/analytics";

interface ApiResponse {
  success: boolean;
  message: string;
  inquiryId?: string;
}

function getDefaultValues(): ContactFormData {
  return {
    name: "",
    email: "",
    websiteUrl: "",
    serviceRequired: "shopify-development",
    message: "",
    company: "",
    formLoadedAt: Date.now(),
    captchaToken: "",
  };
}

function normalizeUrlInput(raw?: string): string {
  const trimmed = (raw || "").trim();
  if (!trimmed) return "";
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function useContactForm() {
  const { addToast } = useToast();

  const form = useForm<ContactFormData>({
    resolver: contactResolver,
    defaultValues: getDefaultValues(),
    mode: "onTouched",
  });

  const { mutate, isLoading, isSuccess, isError, error, reset } =
    useApiMutation<ApiResponse, ContactFormData>(
      async (formData, signal) => {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
          signal,
        });

        const json = await response.json();
        if (!response.ok) {
          throw new Error(
            json.message || "Submission failed. Please try again.",
          );
        }
        return json;
      },
      {
        onSuccess: (data) => {
          const serviceNeeded = form.getValues("serviceRequired") || "unknown";
          pushEvent(EVENTS.generateLead, {
            value: 1,
            currency: "USD",
            service_needed: serviceNeeded,
            form_location: "contact_section",
          });
          form.reset(getDefaultValues());
          addToast({
            type: "success",
            title: "Audit request received",
            description: data.message,
          });
        },
        onError: (errMsg) => {
          addToast({
            type: "error",
            title: "Unable to send request",
            description: errMsg,
          });
        },
      },
    );

  const onSubmit = form.handleSubmit(async (data) => {
    const normalized: ContactFormData = {
      ...data,
      websiteUrl: normalizeUrlInput(data.websiteUrl),
    };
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
