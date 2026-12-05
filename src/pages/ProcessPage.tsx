import { ArrowRight } from 'lucide-react';
import { DIFFERENTIATORS, PROCESS_STEPS } from '../data/deepbyto';

interface ProcessPageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function ProcessPage({ onNavigate }: ProcessPageProps) {
  return (
    <div>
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
            <span className="text-slate-900">How We Work</span>
          </nav>

          <div className="max-w-3xl">
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              How We Turn Business Requirements into Production Software
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              We follow a transparent five-stage engineering process so you always know what is being built, why each technical choice was made, and when it ships.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-sm font-semibold text-blue-800 tabular-nums">
                  Step {step.number}
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-950">
                  {step.title}
                </h2>
              </div>
              <div className="md:col-span-8 space-y-3">
                <p className="text-base text-slate-600 leading-relaxed">{step.summary}</p>
                <p className="text-sm font-medium text-slate-900">
                  Key deliverable: <span className="text-slate-700 font-normal">{step.deliverable}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Principles behind every delivery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {DIFFERENTIATORS.map((d) => (
              <div key={d.title} className="border border-slate-200 rounded-xl p-6">
                <h3 className="font-display text-lg font-bold text-slate-950">{d.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{d.description}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Ready to start Step 01?
              </h2>
              <p className="mt-1 text-sm sm:text-base text-slate-600">
                Share your project requirements and receive a clear architectural recommendation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer shrink-0"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
