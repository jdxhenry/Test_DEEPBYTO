import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceCategory } from '../data/deepbyto';

interface ServicesGridProps {
  onSelectService: (slug: string) => void;
  onRequestConsultation: (slug: string) => void;
}

const FILTER_OPTIONS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services (7)' },
  { id: 'ai-software', label: 'AI & Custom Software' },
  { id: 'web-mobile', label: 'Web & Mobile Apps' },
  { id: 'cloud-security', label: 'Cloud, Support & Security' },
];

export function ServicesGrid({ onSelectService, onRequestConsultation }: ServicesGridProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeFilter);

  return (
    <section id="services" className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-800 mb-2">Core Engineering Services</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Seven integrated capabilities built around real business problems
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Every service clearly defines the bottleneck it removes, how our engineers deliver it, and what practical outcome you receive.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid: Service 01 spans 2 columns on desktop when showing all */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service, index) => {
            const isFeatured = activeFilter === 'all' && index === 0;
            return (
              <article
                key={service.slug}
                className={`bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300 ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  {/* Zero-pill unboxed metadata with typographic separators */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500 mb-3">
                    <span className="font-mono tabular-nums text-slate-700 font-semibold">
                      {service.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{service.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-blue-800 font-semibold">
                      {service.startingPrice}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                    {service.number}. {service.name}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.tagline}
                  </p>

                  <div
                    className={`mt-5 pt-5 border-t border-slate-100 grid gap-4 ${
                      isFeatured ? 'sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-semibold text-slate-900 mb-1">Problem addressed</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.customerProblem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900 mb-1">Practical outcome</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.practicalOutcome}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.slug)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-blue-800 hover:text-blue-950 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore {service.shortName}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRequestConsultation(service.slug)}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {service.ctaLabel}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
