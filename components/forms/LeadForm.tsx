"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { trackFormSubmit } from "@/lib/analytics/events";
import type { ClientService } from "@/types/client";

interface LeadFormProps {
  services: ClientService[];
  defaultServiceSlug?: string;
}

const initialState = {
  name: "",
  phone: "",
  email: "",
  serviceAddress: "",
  zip: "",
  serviceRequested: "",
  problemDescription: "",
  propertyType: "single_family",
  decisionMakerStatus: "homeowner",
  systemAgeYears: "",
  urgency: "this_week",
  preferredContactTime: "anytime",
  consentGiven: false,
  website: "", // honeypot
};

export function LeadForm({ services, defaultServiceSlug }: LeadFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({
    ...initialState,
    serviceRequested: defaultServiceSlug ?? services[0]?.slug ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);
    setErrors({});

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          systemAgeYears: form.systemAgeYears ? Number(form.systemAgeYears) : null,
          campaign: searchParams.get("utm_campaign") ?? undefined,
          keyword: searchParams.get("utm_term") ?? undefined,
          gclid: searchParams.get("gclid") ?? undefined,
          landingPage: typeof window !== "undefined" ? window.location.pathname : undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? {});
        setSubmitError(data.message ?? "Please fix the highlighted fields and try again.");
        setSubmitting(false);
        return;
      }

      trackFormSubmit(form.serviceRequested);
      router.push("/thank-you");
    } catch (err) {
      setSubmitError("Something went wrong submitting your request. Please call us instead.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot - hidden from real users, visible to naive bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input
            required
            className="form-input"
            value={form.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
        </Field>
        <Field label="Phone" error={errors.phone}>
          <input
            required
            type="tel"
            className="form-input"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </Field>
        <Field label="Email (optional)" error={errors.email}>
          <input
            type="email"
            className="form-input"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </Field>
        <Field label="ZIP Code" error={errors.zip}>
          <input
            required
            className="form-input"
            value={form.zip}
            onChange={(e) => updateField("zip", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Service Address (optional)" error={errors.serviceAddress}>
        <input
          className="form-input"
          value={form.serviceAddress}
          onChange={(e) => updateField("serviceAddress", e.target.value)}
        />
      </Field>

      <Field label="What service do you need?" error={errors.serviceRequested}>
        <select
          required
          className="form-input"
          value={form.serviceRequested}
          onChange={(e) => updateField("serviceRequested", e.target.value)}
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Describe the problem" error={errors.problemDescription}>
        <textarea
          required
          rows={4}
          className="form-input"
          value={form.problemDescription}
          onChange={(e) => updateField("problemDescription", e.target.value)}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Property Type" error={errors.propertyType}>
          <select
            className="form-input"
            value={form.propertyType}
            onChange={(e) => updateField("propertyType", e.target.value)}
          >
            <option value="single_family">Single-family home</option>
            <option value="condo">Condo</option>
            <option value="apartment">Apartment</option>
            <option value="commercial">Commercial</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Are you the homeowner or authorized decision-maker?" error={errors.decisionMakerStatus}>
          <select
            className="form-input"
            value={form.decisionMakerStatus}
            onChange={(e) => updateField("decisionMakerStatus", e.target.value)}
          >
            <option value="homeowner">Yes, homeowner</option>
            <option value="landlord">Yes, landlord</option>
            <option value="property_manager">Yes, property manager</option>
            <option value="tenant_not_authorized">No, I&apos;m a tenant without authorization</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Approximate system age (years, optional)" error={errors.systemAgeYears}>
          <input
            type="number"
            min={0}
            max={60}
            className="form-input"
            value={form.systemAgeYears}
            onChange={(e) => updateField("systemAgeYears", e.target.value)}
          />
        </Field>
        <Field label="How urgent is this?" error={errors.urgency}>
          <select
            className="form-input"
            value={form.urgency}
            onChange={(e) => updateField("urgency", e.target.value)}
          >
            <option value="emergency_today">Emergency - need help today</option>
            <option value="this_week">This week</option>
            <option value="this_month">This month</option>
            <option value="just_researching">Just researching options</option>
          </select>
        </Field>
        <Field label="Preferred contact time" error={errors.preferredContactTime}>
          <select
            className="form-input"
            value={form.preferredContactTime}
            onChange={(e) => updateField("preferredContactTime", e.target.value)}
          >
            <option value="morning">Morning</option>
            <option value="afternoon">Afternoon</option>
            <option value="evening">Evening</option>
            <option value="anytime">Anytime</option>
          </select>
        </Field>
      </div>

      <label className="flex items-start gap-3 text-sm text-slate-600">
        <input
          type="checkbox"
          required
          className="mt-1"
          checked={form.consentGiven}
          onChange={(e) => updateField("consentGiven", e.target.checked)}
        />
        <span>
          I consent to be contacted by phone, SMS, and email about my service request. See our{" "}
          <a href="/privacy" className="underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      {errors.consentGiven && <p className="text-sm text-red-600">{errors.consentGiven[0]}</p>}

      {submitError && <p className="text-sm text-red-600">{submitError}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Submitting..." : "Request Service"}
      </button>

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #cbd5e1;
          border-radius: 0.5rem;
          padding: 0.6rem 0.75rem;
          font-size: 0.95rem;
        }
        .form-input:focus {
          outline: none;
          border-color: #0f5ea8;
          box-shadow: 0 0 0 2px #e8f1fa;
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1">{children}</div>
      {error && <p className="mt-1 text-sm text-red-600">{error[0]}</p>}
    </label>
  );
}
