import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Copy, Mail, AlertCircle, Send } from 'lucide-react';
import { BRAND, SERVICES } from '../data/deepbyto';

interface ConsultationFormProps {
  initialService?: string;
  initialPlan?: string;
}

interface FormValues {
  name: string;
  email: string;
  company: string;
  service: string;
  requirements: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  requirements?: string;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => ({ value: s.slug, label: `${s.shortName} (${s.startingPrice})` })),
  { value: 'business-track', label: 'DEEPBYTO for Business (Retainer / Enterprise)' },
  { value: 'general-consultation', label: 'General Technical Consultation' },
];

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

export function ConsultationForm({ initialService, initialPlan }: ConsultationFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    company: '',
    service: initialService || 'ai-services',
    requirements: initialPlan
      ? `Interested in the ${initialPlan} plan. Project goals:\n`
      : '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitMode, setSubmitMode] = useState<'idle' | 'endpoint-sent' | 'static-prepared' | 'endpoint-error'>('idle');
  const [endpointErrorMsg, setEndpointErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({
        ...prev,
        service: initialService,
        requirements:
          initialPlan && !prev.requirements.includes(initialPlan)
            ? `Interested in the ${initialPlan} plan.\n${prev.requirements}`
            : prev.requirements,
      }));
    }
  }, [initialService, initialPlan]);

  function validate(data: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid business email address.';
    }
    if (!data.service) {
      nextErrors.service = 'Please choose a service of interest.';
    }
    if (!data.requirements.trim() || data.requirements.trim().length < 15) {
      nextErrors.requirements =
        'Please describe your project requirements in at least 15 characters so we can prepare a useful response.';
    }
    return nextErrors;
  }

  const selectedServiceLabel =
    SERVICE_OPTIONS.find((opt) => opt.value === values.service)?.label || values.service;

  const formattedBrief = [
    `Name: ${values.name.trim()}`,
    `Business Email: ${values.email.trim()}`,
    `Company: ${values.company.trim() || 'Not specified'}`,
    `Service of Interest: ${selectedServiceLabel}`,
    initialPlan ? `Selected Tier: ${initialPlan}` : null,
    `Requirements:\n${values.requirements.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `[Consultation Request] ${selectedServiceLabel} — ${values.name.trim()}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (FORM_ENDPOINT) {
      setSubmitting(true);
      setEndpointErrorMsg('');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            company: values.company.trim(),
            service: selectedServiceLabel,
            plan: initialPlan || undefined,
            requirements: values.requirements.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error(`Submission returned HTTP ${res.status}`);
        }
        setSubmitMode('endpoint-sent');
      } catch (err) {
        setSubmitMode('endpoint-error');
        setEndpointErrorMsg(
          err instanceof Error
            ? `${err.message}. You can still send your prepared enquiry directly via your email app below.`
            : 'Unable to reach the configured form endpoint. Use the direct email option below.'
        );
      } finally {
        setSubmitting(false);
      }
    } else {
      // Honest static GitHub Pages fallback: validate & prepare actionable dispatch brief
      setSubmitMode('static-prepared');
    }
  }

  async function handleCopyBrief() {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function handleReset() {
    setSubmitMode('idle');
    setErrors({});
    setEndpointErrorMsg('');
    setValues({
      name: '',
      email: '',
      company: '',
      service: initialService || 'ai-services',
      requirements: '',
    });
  }

  if (submitMode === 'endpoint-sent') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-xl font-bold text-slate-950">
              Consultation request received
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Thank you, {values.name.trim()}. Your enquiry for{' '}
              <span className="font-semibold">{selectedServiceLabel}</span> has been submitted. Our engineering team reviews all requests and replies via email.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  if (submitMode === 'static-prepared' || submitMode === 'endpoint-error') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-slate-50 border border-slate-300 rounded-xl p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          {submitMode === 'endpoint-error' ? (
            <AlertCircle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-6 h-6 text-blue-800 shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <div>
            <h3 className="font-display text-xl font-bold text-slate-950">
              {submitMode === 'endpoint-error'
                ? 'Endpoint unavailable — send directly via email'
                : 'Enquiry brief validated and ready to send'}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {submitMode === 'endpoint-error'
                ? endpointErrorMsg
                : `Because this static GitHub Pages site runs without a backend mail server, click below to dispatch your pre-filled enquiry directly to ${BRAND.email}, or copy the formatted brief to send on your preferred channel.`}
            </p>
          </div>
        </div>

        <pre className="bg-white border border-slate-200 rounded-lg p-4 text-xs font-mono text-slate-800 whitespace-pre-wrap leading-relaxed overflow-x-auto">
          {formattedBrief}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Open in Email App ({BRAND.email})</span>
          </a>

          <button
            type="button"
            onClick={handleCopyBrief}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <Copy className="w-4 h-4" aria-hidden="true" />
            <span>{copied ? 'Copied to clipboard' : 'Copy Enquiry Brief'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubmitMode('idle')}
            className="min-h-[44px] px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-950 underline underline-offset-4 cursor-pointer"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {initialPlan && (
        <div className="text-xs font-medium text-slate-600 pb-2 border-b border-slate-200">
          Selected reference tier: <span className="font-semibold text-slate-950">{initialPlan}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Full Name <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => {
              setValues({ ...values, name: e.target.value });
              if (errors.name) setErrors({ ...errors, name: undefined });
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            placeholder="Alex Morgan"
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg transition-colors placeholder:text-slate-400 ${
              errors.name ? 'border-red-600 bg-red-50/30' : 'border-slate-300 hover:border-slate-400'
            }`}
          />
          {errors.name && (
            <p id="enquiry-name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Business Email <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => {
              setValues({ ...values, email: e.target.value });
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            placeholder="alex@company.com"
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg transition-colors placeholder:text-slate-400 ${
              errors.email ? 'border-red-600 bg-red-50/30' : 'border-slate-300 hover:border-slate-400'
            }`}
          />
          {errors.email && (
            <p id="enquiry-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Company */}
        <div>
          <label htmlFor="enquiry-company" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Company or Organization <span className="text-xs font-normal text-slate-500">(optional)</span>
          </label>
          <input
            id="enquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => setValues({ ...values, company: e.target.value })}
            placeholder="Northstar Logistics"
            className="w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 hover:border-slate-400 rounded-lg transition-colors placeholder:text-slate-400"
          />
        </div>

        {/* Service of Interest */}
        <div>
          <label htmlFor="enquiry-service" className="block text-sm font-semibold text-slate-900 mb-1.5">
            Service of Interest <span className="text-red-700" aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            value={values.service}
            onChange={(e) => {
              setValues({ ...values, service: e.target.value });
              if (errors.service) setErrors({ ...errors, service: undefined });
            }}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'enquiry-service-error' : undefined}
            className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg transition-colors ${
              errors.service ? 'border-red-600' : 'border-slate-300 hover:border-slate-400'
            }`}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="enquiry-service-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      {/* Brief description of requirements */}
      <div>
        <label htmlFor="enquiry-requirements" className="block text-sm font-semibold text-slate-900 mb-1.5">
          Brief Description of Requirements <span className="text-red-700" aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-requirements"
          name="requirements"
          rows={4}
          required
          value={values.requirements}
          onChange={(e) => {
            setValues({ ...values, requirements: e.target.value });
            if (errors.requirements) setErrors({ ...errors, requirements: undefined });
          }}
          aria-invalid={Boolean(errors.requirements)}
          aria-describedby={
            errors.requirements ? 'enquiry-requirements-error' : 'enquiry-requirements-help'
          }
          placeholder="Outline the problem you want to solve, key features or integrations needed, and your target timeline."
          className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg transition-colors placeholder:text-slate-400 ${
            errors.requirements
              ? 'border-red-600 bg-red-50/30'
              : 'border-slate-300 hover:border-slate-400'
          }`}
        />
        {errors.requirements ? (
          <p id="enquiry-requirements-error" role="alert" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.requirements}
          </p>
        ) : (
          <p id="enquiry-requirements-help" className="mt-1.5 text-xs text-slate-500">
            Include your current workflow, target audience, or existing tech stack if applicable.
          </p>
        )}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-sm sm:text-base font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{submitting ? 'Submitting Request...' : 'Prepare & Send Consultation Request'}</span>
        </button>

        <p className="text-xs text-slate-500">
          {FORM_ENDPOINT
            ? 'Direct form submission enabled.'
            : `Validates here and opens ${BRAND.email} with your structured brief.`}
        </p>
      </div>
    </form>
  );
}
