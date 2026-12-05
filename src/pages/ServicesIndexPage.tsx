import { ServicesGrid } from '../components/ServicesGrid';
import { SERVICES } from '../data/deepbyto';
import { ArrowRight } from 'lucide-react';

interface ServicesIndexPageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function ServicesIndexPage({ onNavigate }: ServicesIndexPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 mb-4 flex items-center gap-2">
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
            <span className="text-slate-900">Services</span>
          </nav>

          <div className="max-w-3xl">
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Software, AI, Cloud &amp; Security Services Built Around Clear Outcomes
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Every service line is structured to solve a specific operational or growth bottleneck—whether you are launching your first website, automating manual work with AI, or hardening production infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Services Grid */}
      <ServicesGrid
        onSelectService={(slug) => onNavigate(`/services/${slug}`)}
        onRequestConsultation={(slug) => onNavigate('/contact', { service: slug })}
      />

      {/* Quick Comparison Table */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              At-a-glance service &amp; entry pricing comparison
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              All custom code and deliverables remain 100% owned by your organization.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                  <th className="py-3.5 px-4">Service</th>
                  <th className="py-3.5 px-4">Primary Problem Addressed</th>
                  <th className="py-3.5 px-4">Entry Tier</th>
                  <th className="py-3.5 px-4 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {SERVICES.map((service) => (
                  <tr key={service.slug} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 px-4 font-display font-semibold text-slate-950 whitespace-nowrap">
                      {service.number}. {service.shortName}
                    </td>
                    <td className="py-4 px-4 text-slate-600 max-w-md">{service.customerProblem}</td>
                    <td className="py-4 px-4 font-mono tabular-nums font-medium text-blue-800 whitespace-nowrap">
                      {service.startingPrice}
                    </td>
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/services/${service.slug}`)}
                        className="inline-flex items-center gap-1 font-semibold text-blue-800 hover:text-blue-950 cursor-pointer"
                      >
                        <span>View</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
