import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/deepbyto';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function ServiceDetailPage({ service, onNavigate }: ServiceDetailPageProps) {
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      {/* Hero Header */}
      <section className="bg-white border-b border-slate-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500 mb-5 flex flex-wrap items-center gap-2"
          >
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-slate-900"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="hover:text-slate-900"
            >
              Services
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-slate-900">{service.shortName}</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-3">
              <span className="font-mono tabular-nums text-slate-800 font-semibold">
                {service.number}
              </span>
              <span aria-hidden="true">·</span>
              <span>{service.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-blue-800 font-semibold">
                {service.startingPrice}
              </span>
            </div>

            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)' }}
            >
              {service.name}
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">{service.tagline}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('/contact', { service: service.slug })}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm sm:text-base font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>All 7 Services</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Part Structured Service Breakdown */}
      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Main Narrative Breakdown */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    1. What this service is
                  </h2>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    {service.whatItIs}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    2. Which customer problem it addresses
                  </h2>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    {service.customerProblem}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    3. Why that problem matters
                  </h2>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    {service.whyItMatters}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    4. How DEEPBYTO solves it
                  </h2>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    {service.howWeSolveIt}
                  </p>
                </div>

                <div className="pt-5 border-t border-slate-100">
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    5. Practical outcome you can expect
                  </h2>
                  <p className="mt-2 text-base text-slate-600 leading-relaxed">
                    {service.practicalOutcome}
                  </p>
                </div>
              </div>
            </div>

            {/* Who Benefits & Direct CTA Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  6. Who benefits most
                </h2>
                <ul className="space-y-3">
                  {service.whoBenefits.map((audience) => (
                    <li key={audience} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <Check className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{audience}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs font-medium text-slate-500">
                    Ready to discuss your requirements?
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', { service: service.slug })}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Capabilities Included */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Technical Capabilities</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              What we build under {service.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.capabilities.map((cap, idx) => (
              <div key={cap.title} className="border border-slate-200 rounded-xl p-6 bg-white">
                <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Plans */}
      <section className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Transparent Entry Tiers</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Choose the starting tier that matches your scope
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Every plan includes initial discovery scoping and full ownership of delivered work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {service.plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between bg-white ${
                  plan.highlighted
                    ? 'border-2 border-blue-800'
                    : 'border border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-2">
                    <span>{plan.billingNote}</span>
                    {plan.highlighted && (
                      <span className="font-semibold text-blue-800">Most Selected</span>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-950">{plan.name}</h3>
                  <div className="mt-2 font-display text-3xl font-bold text-slate-950 tabular-nums">
                    {plan.price}
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{plan.description}</p>

                  <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" aria-hidden="true" />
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
                        service: service.slug,
                        plan: `${service.shortName} — ${plan.name} (${plan.price})`,
                      })
                    }
                    className={`w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      plan.highlighted
                        ? 'text-white bg-blue-800 hover:bg-blue-900'
                        : 'text-slate-950 bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services Switcher */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-lg font-bold text-slate-950 mb-5">
            Explore other DEEPBYTO services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <button
                key={other.slug}
                type="button"
                onClick={() => onNavigate(`/services/${other.slug}`)}
                className="text-left border border-slate-200 rounded-xl p-4 hover:border-blue-800 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-slate-500 tabular-nums">
                    {other.number} · {other.startingPrice}
                  </div>
                  <div className="font-display font-semibold text-slate-950 mt-0.5">
                    {other.shortName}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
