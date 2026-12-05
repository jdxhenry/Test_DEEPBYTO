import { ArrowRight, ExternalLink } from 'lucide-react';
import { BRAND, OPEN_SOURCE_PROJECTS, TECH_AREAS } from '../data/deepbyto';

interface OpenSourcePageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function OpenSourcePage({ onNavigate }: OpenSourcePageProps) {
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
            <span className="text-slate-900">Open Source &amp; R&amp;D</span>
          </nav>

          <div className="max-w-3xl">
            <h1
              className="font-display font-bold text-slate-950 tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Open-Source Tooling &amp; Applied AI Research
            </h1>
            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
              DEEPBYTO builds and publishes practical machine learning engines, security utilities, prompt engineering guides, and web demos openly on GitHub.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.githubOrg}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <span>Visit github.com/DEEPBYTO</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Discuss R&amp;D Collaboration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Public GitHub Repositories */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Verified Public Repositories</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Open-source projects maintained by DEEPBYTO
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPEN_SOURCE_PROJECTS.map((project) => (
              <a
                key={project.name}
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-blue-800 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-2">
                    <span>{project.domain}</span>
                    <ExternalLink
                      className="w-4 h-4 text-slate-400 group-hover:text-blue-800 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-950 group-hover:text-blue-800 transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{project.description}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-slate-100 text-xs font-mono text-slate-500">
                  github.com/DEEPBYTO/{project.name}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Technology Research Domains */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-blue-800 mb-2">Research &amp; Development</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Six core technology domains
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {TECH_AREAS.map((area) => (
              <div key={area.number} className="border border-slate-200 rounded-xl p-6 bg-white">
                <span className="font-mono text-xs font-semibold text-blue-800 tabular-nums">
                  {area.number}.
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-950">{area.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-950">
                Explore interactive demos, developer tools &amp; articles
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Access DEEPBYTO&apos;s published demos, utilities, and technical articles directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={BRAND.demosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                <span>Demos</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND.toolsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                <span>Tools</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND.articlesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-100"
              >
                <span>Articles</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 cursor-pointer"
              >
                <span>Consult with us</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
