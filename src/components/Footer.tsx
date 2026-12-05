import { BRAND, SERVICES } from '../data/deepbyto';

interface FooterProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-slate-950"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="#0F172A" />
                <path
                  d="M7.5 8H12C14.4853 8 16.5 9.79086 16.5 12C16.5 14.2091 14.4853 16 12 16H7.5V8Z"
                  stroke="#FFFFFF"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path d="M10.5 12H13" stroke="#60A5FA" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
              <span>DEEPBYTO</span>
            </a>
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm">
              AI and software engineering partner building practical automation systems, custom software, responsive web platforms, and secure cloud infrastructure.
            </p>
            <p className="text-sm font-medium text-slate-900">
              <a
                href={`mailto:${BRAND.email}`}
                className="underline decoration-slate-300 underline-offset-4 hover:decoration-blue-800 hover:text-blue-800 transition-colors"
              >
                {BRAND.email}
              </a>
            </p>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-display font-semibold text-slate-950">Services</h2>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <a
                    href={`#/services/${service.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${service.slug}`);
                    }}
                    className="text-slate-600 hover:text-blue-800 transition-colors"
                  >
                    {service.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Process */}
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-sm font-display font-semibold text-slate-950">Company</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#/business"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/business');
                  }}
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  DEEPBYTO for Business
                </a>
              </li>
              <li>
                <a
                  href="#/process"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/process');
                  }}
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  How We Work
                </a>
              </li>
              <li>
                <a
                  href="#/open-source"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/open-source');
                  }}
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  Open Source &amp; R&amp;D
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  Request Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-sm font-display font-semibold text-slate-950">Resources &amp; Channels</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={BRAND.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  GitHub Repositories
                </a>
              </li>
              <li>
                <a
                  href={BRAND.demosUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  Interactive Demos
                </a>
              </li>
              <li>
                <a
                  href={BRAND.toolsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  Developer Tools
                </a>
              </li>
              <li>
                <a
                  href={BRAND.articlesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 hover:text-blue-800 transition-colors"
                >
                  Articles &amp; Blogs
                </a>
              </li>
              <li className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                <a href={BRAND.xUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                  X
                </a>
                <a href={BRAND.youtubeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                  YouTube
                </a>
                <a href={BRAND.discordUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                  Discord
                </a>
                <a href={BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>{BRAND.copyright}</p>
          <p>Built for clear communication, 100% client code ownership, and dependable production delivery.</p>
        </div>
      </div>
    </footer>
  );
}
