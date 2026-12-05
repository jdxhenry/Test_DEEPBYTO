import { ExternalLink, Mail } from 'lucide-react';
import { ConsultationForm } from '../components/ConsultationForm';
import { BRAND } from '../data/deepbyto';

interface ContactPageProps {
  initialService?: string;
  initialPlan?: string;
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function ContactPage({ initialService, initialPlan, onNavigate }: ContactPageProps) {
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
            <span className="text-slate-900">Contact &amp; Consultation</span>
          </nav>

          <div className="max-w-3xl">
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Request a Consultation or Project Quote
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              Tell us what challenge you are solving, select your area of interest, and get a practical engineering recommendation without sales pressure.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
            <h2 className="font-display text-2xl font-bold text-slate-950 mb-2">
              Project Enquiry Form
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Fields marked with <span className="text-red-700">*</span> are required.
            </p>
            <ConsultationForm initialService={initialService} initialPlan={initialPlan} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-5">
              <h2 className="font-display text-xl font-bold text-slate-950">
                Official Contact Channels
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Prefer reaching out directly? Use any of DEEPBYTO&apos;s verified channels below.
              </p>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-blue-800 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-slate-950">Official Email</div>
                    <div className="text-slate-600 font-mono text-xs mt-0.5">{BRAND.email}</div>
                  </div>
                  <Mail className="w-4 h-4 text-blue-800 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-blue-800 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-slate-950">GitHub Organization</div>
                    <div className="text-slate-600 text-xs mt-0.5">github.com/DEEPBYTO</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-blue-800 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-slate-950">Discord Community</div>
                    <div className="text-slate-600 text-xs mt-0.5">Live developer &amp; collaboration chat</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-slate-200 hover:border-blue-800 transition-colors"
                >
                  <div>
                    <div className="font-semibold text-slate-950">WhatsApp Channel</div>
                    <div className="text-slate-600 text-xs mt-0.5">Product updates &amp; announcements</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-950">
                What happens after you reach out?
              </h3>
              <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside leading-relaxed">
                <li>We review your goals, technical context, and timeline.</li>
                <li>We follow up to clarify constraints or schedule a discovery call.</li>
                <li>You receive a concrete scope, architecture plan, and clear pricing.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
