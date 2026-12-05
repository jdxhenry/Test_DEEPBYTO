import { useEffect } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SERVICES } from './data/deepbyto';
import { BusinessPage } from './pages/BusinessPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OpenSourcePage } from './pages/OpenSourcePage';
import { ProcessPage } from './pages/ProcessPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesIndexPage } from './pages/ServicesIndexPage';
import { useHashRoute } from './router';

export default function App() {
  const { route, navigate } = useHashRoute();
  const { path, query } = route;

  const matchedService = path.startsWith('/services/')
    ? SERVICES.find((s) => s.slug === path.replace('/services/', ''))
    : undefined;

  // Keep document title synchronized with current route for SEO & accessibility
  useEffect(() => {
    if (path === '/') {
      document.title = 'DEEPBYTO — AI Systems & Custom Software Engineering';
    } else if (path === '/services') {
      document.title = 'Services — DEEPBYTO AI & Software Engineering';
    } else if (matchedService) {
      document.title = `${matchedService.shortName} — DEEPBYTO`;
    } else if (path === '/business') {
      document.title = 'DEEPBYTO for Business — Enterprise & SME Technology Partner';
    } else if (path === '/process') {
      document.title = 'How We Work — DEEPBYTO Delivery Process';
    } else if (path === '/open-source') {
      document.title = 'Open Source & R&D — DEEPBYTO';
    } else if (path === '/contact') {
      document.title = 'Request a Consultation — DEEPBYTO';
    } else {
      document.title = 'Page Not Found — DEEPBYTO';
    }
  }, [path, matchedService]);

  const renderPage = () => {
    if (path === '/') {
      return <HomePage onNavigate={navigate} />;
    }
    if (path === '/services') {
      return <ServicesIndexPage onNavigate={navigate} />;
    }
    if (matchedService) {
      return <ServiceDetailPage service={matchedService} onNavigate={navigate} />;
    }
    if (path === '/business') {
      return <BusinessPage onNavigate={navigate} />;
    }
    if (path === '/process') {
      return <ProcessPage onNavigate={navigate} />;
    }
    if (path === '/open-source') {
      return <OpenSourcePage onNavigate={navigate} />;
    }
    if (path === '/contact') {
      return (
        <ContactPage
          initialService={query.get('service') || undefined}
          initialPlan={query.get('plan') || undefined}
          onNavigate={navigate}
        />
      );
    }
    return <NotFoundPage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-800 focus:text-white focus:rounded-lg focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar currentPath={path} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
