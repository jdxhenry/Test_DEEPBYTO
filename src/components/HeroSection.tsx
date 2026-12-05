import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CAPABILITY_HIGHLIGHTS } from '../data/deepbyto';

interface HeroSectionProps {
  onRequestConsultation: (serviceSlug?: string) => void;
  onExploreServices: () => void;
  onOpenService: (slug: string) => void;
}

interface ScopeTab {
  id: string;
  label: string;
  title: string;
  problemSolved: string;
  deliverables: string[];
  entryTier: string;
  serviceSlug: string;
  ctaText: string;
}

const SCOPE_TABS: ScopeTab[] = [
  {
    id: 'ai',
    label: 'AI & Automation',
    title: 'AI Systems & Workflow Automation',
    problemSolved: 'Eliminate repetitive manual triage, slow customer replies, and disconnected operational tasks.',
    deliverables: [
      'Customer support & lead qualification chatbots',
      'Task-focused AI agents & API automation',
      'Custom predictive ML models & data pipelines',
    ],
    entryTier: 'Starting at $99+',
    serviceSlug: 'ai-services',
    ctaText: 'Explore AI Services',
  },
  {
    id: 'web-software',
    label: 'Web & Software',
    title: 'Web Platforms & Custom Software',
    problemSolved: 'Replace slow templates and rigid spreadsheets with fast websites and tailored ERP/CRM tools.',
    deliverables: [
      'Conversion-ready responsive websites & stores',
      'Custom ERP, CRM, inventory & desktop apps',
      'Android, iOS & cross-platform mobile apps',
    ],
    entryTier: 'Web from $5+ · Software from $99+',
    serviceSlug: 'web-services',
    ctaText: 'Explore Web & Software',
  },
  {
    id: 'cloud-security',
    label: 'Cloud & Security',
    title: 'Cloud Infrastructure, Support & Security',
    problemSolved: 'Stop fragile manual deployments, unpatched servers, and blind spots across production security.',
    deliverables: [
      'Multi-cloud setup & automated CI/CD releases',
      'Monthly maintenance, backups & uptime checks',
      'Security audits, pentesting & hardening',
    ],
    entryTier: 'Deploy from $29+ · Security from $149+',
    serviceSlug: 'cybersecurity',
    ctaText: 'Explore Cloud & Security',
  },
];

export function HeroSection({
  onRequestConsultation,
  onExploreServices,
  onOpenService,
}: HeroSectionProps) {
  const [activeTabId, setActiveTabId] = useState<string>('ai');
  const activeTab = SCOPE_TABS.find((t) => t.id === activeTabId) || SCOPE_TABS[0];

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        {/* 2-Column Balanced Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Proposition & Primary Conversion Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-800 mb-3">
              AI &amp; Software Engineering Partner · Individual Projects &amp; Enterprise Track
            </p>
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-[1.12] max-w-2xl"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              Practical AI &amp; Custom Software Built for Measurable Business Growth
            </h1>
            <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-2xl">
              DEEPBYTO helps startups, SMEs, and growing organizations automate manual workflows, launch conversion-ready web and mobile products, and secure cloud infrastructure—with 100% code ownership and clear pricing.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onRequestConsultation()}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 text-base font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 text-base font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Our Services
              </button>
            </div>

            <p className="mt-5 text-sm text-slate-500">
              Clear scoping before you commit · No vendor lock-in · Direct engineering communication
            </p>
          </div>

          {/* Right Column: Interactive Capability & Deliverable Explorer */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-medium text-slate-500">
                    Interactive Scope Preview
                  </span>
                  <span className="text-xs font-mono tabular-nums text-slate-600">
                    {activeTab.entryTier}
                  </span>
                </div>

                {/* Segmented Interactive Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Engineering domains"
                  className="grid grid-cols-3 gap-1 p-1 bg-slate-200/70 rounded-lg mb-6"
                >
                  {SCOPE_TABS.map((tab) => {
                    const selected = tab.id === activeTab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`min-h-[38px] px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap truncate cursor-pointer ${
                          selected
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Panel Content */}
                <div role="tabpanel" className="space-y-4">
                  <h2 className="font-display text-xl font-bold text-slate-950 leading-snug">
                    {activeTab.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {activeTab.problemSolved}
                  </p>

                  <div className="pt-2 border-t border-slate-200 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-900">Typical deliverables</p>
                    <ul className="space-y-2">
                      {activeTab.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                          <Check className="w-4 h-4 text-blue-800 mt-0.5 shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                <a
                  href={`#/services/${activeTab.serviceSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenService(activeTab.serviceSlug);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-950 transition-colors"
                >
                  <span>{activeTab.ctaText}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onRequestConsultation(activeTab.serviceSlug)}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Scope this track
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Verifiable Capability Strip */}
        <div className="mt-12 pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPABILITY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <div className="font-display text-2xl font-bold text-slate-950 tabular-nums">
                {item.value}
              </div>
              <div className="text-sm font-semibold text-slate-900">{item.label}</div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
