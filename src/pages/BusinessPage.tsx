import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS_ENGAGEMENT_MODELS, DIFFERENTIATORS } from '../data/deepbyto';

interface BusinessPageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

const BUSINESS_CAPABILITIES = [
  {
    title: 'Enterprise AI & Agents',
    description:
      'Custom AI systems, internal knowledge assistants, and automated operational agents tailored to your company workflows.',
  },
  {
    title: 'Custom Internal Software',
    description:
      'ERP, CRM, billing, and operational platforms engineered around how your teams actually work.',
  },
  {
    title: 'Process Automation',
    description:
      'Connect disconnected tools, automate repetitive approvals, and reduce manual reconciliation errors.',
  },
  {
    title: 'Analytics & Data Pipelines',
    description:
      'Clean data ingestion, reporting pipelines, and business dashboards that support faster decisions.',
  },
  {
    title: 'Cloud Infrastructure & DevOps',
    description:
      'Scalable, hardened AWS/GCP/Azure environments with CI/CD pipelines, monitoring, and automated backups.',
  },
  {
    title: 'Dedicated SLA Support',
    description:
      'Long-term system maintenance, security patching, and priority engineering availability.',
  },
];

export function BusinessPage({ onNavigate }: BusinessPageProps) {
  return (
    <div>
      {/* Business Hero */}
      <section className="bg-amber-50/50 border-b border-amber-200 py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-600 mb-5 flex items-center gap-2"
          >
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-slate-950"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-slate-950">DEEPBYTO for Business</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <p className="text-sm font-semibold text-amber-900">
              Enterprise &amp; SME Solutions · Separate from Individual Starter Services
            </p>
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
            >
              A Long-Term AI &amp; Software Engineering Partner for Growing Companies
            </h1>
            <p className="text-lg text-slate-700 leading-relaxed">
              DEEPBYTO for Business is structured for startups, SMEs, and enterprises that need more than a one-off build—combining architecture, AI integration, cloud reliability, and dedicated ongoing support with 100% client ownership.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact', { service: 'business-track' })}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-slate-950 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>Schedule Business Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-slate-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
              >
                Compare Individual Services
              </button>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-amber-200/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <div className="font-display text-2xl font-bold text-slate-950 tabular-nums">7</div>
              <div className="text-sm font-medium text-slate-700">Integrated Engineering Lines</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-slate-950">100%</div>
              <div className="text-sm font-medium text-slate-700">Client Code &amp; IP Ownership</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-slate-950">SLA</div>
              <div className="text-sm font-medium text-slate-700">Priority Support &amp; Uptime</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-slate-950">Zero Lock-In</div>
              <div className="text-sm font-medium text-slate-700">Clean Handover &amp; Docs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Capabilities */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Business Capabilities</p>
            <h2 className="font-display text-3xl font-bold text-slate-950 tracking-tight">
              End-to-end technical execution across your stack
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_CAPABILITIES.map((cap, idx) => (
              <div key={cap.title} className="border border-slate-200 rounded-xl p-6 bg-white">
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950">{cap.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Engagement Models</p>
            <h2 className="font-display text-3xl font-bold text-slate-950 tracking-tight">
              Flexible ways to partner with DEEPBYTO
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Choose a fixed-scope project, an ongoing monthly retainer, or a custom enterprise SLA.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BUSINESS_ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.name}
                className={`bg-white rounded-xl p-6 sm:p-7 flex flex-col justify-between ${
                  model.highlighted ? 'border-2 border-slate-950' : 'border border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-2">
                    <span>{model.cadence}</span>
                    {model.highlighted && (
                      <span className="font-semibold text-amber-900">Recommended for Growth</span>
                    )}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">{model.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{model.idealFor}</p>

                  <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                    {model.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('/contact', {
                        service: 'business-track',
                        plan: `DEEPBYTO for Business — ${model.name}`,
                      })
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      model.highlighted
                        ? 'text-white bg-slate-950 hover:bg-slate-800'
                        : 'text-slate-950 bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    <span>{model.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Companies Choose DEEPBYTO */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Why companies choose DEEPBYTO over typical agencies
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-lg font-bold text-slate-950">{d.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
