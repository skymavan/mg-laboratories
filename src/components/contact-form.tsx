"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";

import {
  contactFormDefaults,
  contactFormSchema,
  enquiryTypeLabels,
  enquiryTypeValues,
  buildMailtoLink,
  type ContactFormValues,
} from "@/lib/contact";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
};

function FormField({ id, label, error, children, required }: FieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="text-destructive"> *</span> : null}
      </label>
      {children}
      {error ? (
        <p className="form-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: contactFormDefaults,
  });

  function onSubmit(values: ContactFormValues) {
    const mailto = buildMailtoLink(values);
    window.location.assign(mailto);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="contact-form-wrap flex flex-col items-center gap-3 py-12 text-center">
        <CheckCircle2 className="size-10 text-brand" aria-hidden="true" />
        <h3 className="font-heading text-xl font-semibold">Your message is ready</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          We&apos;ve opened your email app with the details filled in. Send it our way
          and we&apos;ll get back to you shortly.
        </p>
        <Button
          variant="outline"
          className="btn-lg mt-2"
          onClick={() => setSubmitted(false)}
        >
          Write another message
        </Button>
      </div>
    );
  }

  return (
    <Reveal className="contact-form-wrap">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
        aria-label="Contact form"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField id="name" label="Name" required error={errors.name?.message}>
            <input
              id="name"
              className="form-input"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              autoComplete="name"
              {...register("name")}
            />
          </FormField>
          <FormField id="email" label="Email" required error={errors.email?.message}>
            <input
              id="email"
              type="email"
              className="form-input"
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              autoComplete="email"
              {...register("email")}
            />
          </FormField>
        </div>

        <FormField
          id="organization"
          label="Organisation"
          error={errors.organization?.message}
        >
          <input
            id="organization"
            className="form-input"
            autoComplete="organization"
            {...register("organization")}
          />
        </FormField>

        <FormField
          id="enquiryType"
          label="Enquiry type"
          required
          error={errors.enquiryType?.message}
        >
          <select
            id="enquiryType"
            className="form-select"
            aria-invalid={errors.enquiryType ? "true" : undefined}
            aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
            defaultValue={contactFormDefaults.enquiryType}
            {...register("enquiryType")}
          >
            {enquiryTypeValues.map((value) => (
              <option key={value} value={value}>
                {enquiryTypeLabels[value]}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="message"
          label="Message"
          required
          error={errors.message?.message}
        >
          <textarea
            id="message"
            className="form-textarea"
            aria-invalid={errors.message ? "true" : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
        </FormField>

        <Button type="submit" className="btn-lg w-full sm:w-auto" disabled={isSubmitting}>
          Send message
        </Button>
      </form>
    </Reveal>
  );
}
