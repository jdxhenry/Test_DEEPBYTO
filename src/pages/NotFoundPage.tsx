import { ArrowLeft, ArrowRight } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (path: string, params?: Record<string, string>) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono text-sm font-semibold text-blue-800 tabular-nums">404 · Page Not Found</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-slate-950 tracking-tight">
          We couldn&apos;t find that page
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
          The page you requested may have moved or the URL may be incorrect. Return to the DEEPBYTO homepage or explore our seven core services below.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <span>Explore Services</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
