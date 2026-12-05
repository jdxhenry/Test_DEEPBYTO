import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, ExternalLink } from 'lucide-react';
import {
  BRAND,
  DIFFERENTIATORS,
  FAQS,
  OPEN_SOURCE_PROJECTS,
  PAIN_POINTS,
  PROCESS_STEPS,
} from '../data/deepbyto';
import { HeroSection } from '../components/HeroSection';
import { ServicesGrid } from '../components/ServicesGrid';
import { ConsultationForm } from '../components/ConsultationForm';

interface HomePageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [selectedEnquiryService, setSelectedEnquiryService] = useState<string>('ai-services');

  const scrollToServices = () => {
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/services');
    }
  };

  const handleRequestConsultation = (serviceSlug?: string) => {
    if (serviceSlug) {
      setSelectedEnquiryService(serviceSlug);
    }
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      onNavigate('/contact', serviceSlug ? { service: serviceSlug } : undefined);
    }
  };

  return (
    <div>
      {/* 1. Hero & Verifiable Capability Strip */}
      <HeroSection
        onRequestConsultation={handleRequestConsultation}
        onExploreServices={scrollToServices}
        onOpenService={(slug) => onNavigate(`/services/${slug}`)}
      />

      {/* 2. Customer Pain Points & Solutions */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-blue-800 mb-2">Problems We Solve</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
              Built to remove operational bottlenecks, not add software complexity
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Businesses rarely need more disconnected tools. They need clear, dependable systems designed around their real constraints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-xl p-6 sm:p-7 bg-white flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-mono tabular-nums text-slate-500 mb-1.5">
                      0{idx + 1} · Common Challenge
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-950 leading-snug">
                      {item.problemTitle}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {item.problemDetail}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-blue-800 mb-1.5">How DEEPBYTO solves it</p>
                    <h4 className="font-display text-base font-semibold text-slate-900">
                      {item.solutionTitle}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {item.solutionDetail}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${item.linkedServiceSlug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950 transition-colors cursor-pointer"
                  >
                    <span>{item.linkedServiceLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Services Overview (Interactive Filter + 7 Services) */}
      <ServicesGrid
        onSelectService={(slug) => onNavigate(`/services/${slug}`)}
        onRequestConsultation={(slug) => handleRequestConsultation(slug)}
      />

      {/* 4. How We Work (5-Step Process) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-blue-800 mb-2">How We Work</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                A structured 5-step delivery process from scoping to ongoing care
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/process')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950 self-start lg:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View full delivery details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-950 leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.summary}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-200 text-xs font-medium text-slate-700">
                  Output: {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Us + Verifiable Open-Source R&D Proof */}
      <section className="py-16 lg:py-24 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Why Choose Us */}
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-medium text-blue-800 mb-2">Why Choose DEEPBYTO</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Engineered for clarity, ownership, and long-term reliability
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DIFFERENTIATORS.map((diff) => (
                <div
                  key={diff.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-2"
                >
                  <h3 className="font-display text-lg font-bold text-slate-950">{diff.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {diff.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verifiable Open-Source Proof */}
          <div className="pt-12 border-t border-slate-200">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-800 mb-2">Public Engineering Proof</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                  Inspect our open-source AI, security, and developer repositories
                </h2>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Rather than relying on vague claims, DEEPBYTO maintains public repositories across machine learning, bot protection, and web engineering on GitHub.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/open-source')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950 self-start lg:self-auto cursor-pointer whitespace-nowrap"
              >
                <span>Explore R&amp;D &amp; Open Source</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {OPEN_SOURCE_PROJECTS.map((project) => (
                <a
                  key={project.name}
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between hover:border-blue-800 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-2">
                      <span>{project.domain}</span>
                      <ExternalLink
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-800 transition-colors"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-950 group-hover:text-blue-800 transition-colors">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <p className="mt-4 text-xs font-mono text-slate-500 truncate">
                    github.com/DEEPBYTO/{project.name}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. DEEPBYTO for Business Spotlight (Preserving Enterprise Amber Track) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50/60 border border-amber-200 rounded-2xl p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-amber-900">
                Enterprise &amp; SME Track · Long-Term Technology Partner
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                DEEPBYTO for Business: Build smarter and scale with a dedicated partner
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Separate from one-off starter services, our Business track pairs startups, SMEs, and enterprises with ongoing engineering capacity, SLA support, custom AI workflows, and full ownership of every system built.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/business')}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-slate-950 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span>Explore Business Track</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestConsultation('business-track')}
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-amber-300 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
                >
                  Request Business Partnership
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-amber-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-950">
                Included in Business Engagements
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Enterprise AI agents, RAG &amp; internal workflow automation</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Custom ERP, CRM &amp; multi-user business platforms</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Production cloud infrastructure, CI/CD &amp; SLA monitoring</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Fixed project, monthly retainer, or custom enterprise contracts</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Objection-Handling FAQ */}
      <section className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Common Questions</p>
            <h2 className="font-display text-3xl font-bold text-slate-950 tracking-tight">
              Clear answers before you reach out
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left font-display text-base font-semibold text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Primary Conversion / Lead Capture Section */}
      <section id="enquiry" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-medium text-blue-800">Start Your Project</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight">
                Request a technical consultation or scoped project quote
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Share what problem you want to solve and which service fits best. We review every enquiry personally and reply with practical next steps—never pushy sales scripts.
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-700">
                <p>
                  <span className="font-semibold text-slate-950">Direct Email:</span>{' '}
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-blue-800 underline underline-offset-4 hover:text-blue-950"
                  >
                    {BRAND.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Open Source &amp; Code:</span>{' '}
                  <a
                    href={BRAND.githubOrg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-800 underline underline-offset-4 hover:text-blue-950"
                  >
                    github.com/DEEPBYTO
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-slate-950">Community Channels:</span>{' '}
                  <a
                    href={BRAND.discordUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 underline underline-offset-4 hover:text-slate-950"
                  >
                    Discord
                  </a>{' '}
                  ·{' '}
                  <a
                    href={BRAND.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 underline underline-offset-4 hover:text-slate-950"
                  >
                    WhatsApp Channel
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
              <ConsultationForm initialService={selectedEnquiryService} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
