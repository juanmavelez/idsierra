import { useEffect, useState } from 'react';
import { AboutPageView } from './components/AboutPageView';
import { AboutSection } from './components/AboutSection';
import { AudienceSection } from './components/AudienceSection';
import { AudiencePageView } from './components/AudiencePageView';
import { BlogArticlePageView } from './components/BlogArticlePageView';
import { BlogIndexPageView } from './components/BlogIndexPageView';
import { BlogSection } from './components/BlogSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ClosingBand } from './components/ClosingBand';
import { ContactSection, type ContactIntent } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeHero } from './components/HomeHero';
import { LegalPageView } from './components/LegalPageView';
import { NotFoundPageView } from './components/NotFoundPageView';
import { PageHeader } from './components/PageHeader';
import { RemoteSupportPage } from './components/RemoteSupportPage';
import { ReviewsSection } from './components/ReviewsSection';
import { ServicePageView } from './components/ServicePageView';
import { ServicesIndexPageView } from './components/ServicesIndexPageView';
import { ZonePageView } from './components/ZonePageView';
import { ZonesIndexPageView } from './components/ZonesIndexPageView';
import { ZonesSection } from './components/ZonesSection';
import { SERVICE_ZONES } from './data/locationsData';
import { BLOG_ARTICLES, SERVICES } from './data/siteData';
import type { AppRoute, ServiceItem, ServiceZone } from './types/site';
import { buildPath, parseRoute } from './utils/router';
import { applySeoToDocument } from './utils/seo';
import { trackContactClicks, trackPageView } from './utils/track';

interface AppProps {
  initialRoute?: AppRoute;
}

export default function App({ initialRoute }: AppProps) {
  const [route, setRoute] = useState<AppRoute>(() =>
    initialRoute ??
    (typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { page: 'home' })
  );
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => trackContactClicks(), []);

  useEffect(() => {
    applySeoToDocument(route);
    trackPageView();
  }, [route]);

  const navigate = (nextRoute: AppRoute, sectionId?: string) => {
    const nextPath = buildPath(nextRoute, sectionId);
    if (typeof window !== 'undefined') {
      const currentFull = `${window.location.pathname}${window.location.hash}`;
      if (currentFull !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      if (sectionId) {
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
    setRoute(nextRoute);
  };

  const handleRequestService = (
    service: ServiceItem,
    clientType: 'Particular' | 'Empresa' = 'Particular'
  ) => {
    setContactIntent({
      label: service.title,
      message: `Hola, Informática de la Sierra. ${clientType === 'Empresa' ? 'Somos una empresa y necesitamos' : 'Soy particular y necesito'} ayuda con: ${service.title}.`,
    });
    navigate({ page: 'contacto' });
  };

  const handleRequestInZone = (
    zone: ServiceZone,
    clientType: 'Particular' | 'Empresa'
  ) => {
    setContactIntent({
      label: `${zone.name} (${clientType})`,
      message:
        clientType === 'Empresa'
          ? `Hola, Informática de la Sierra. Somos una empresa de ${zone.name} y necesitamos ayuda con: `
          : `Hola, Informática de la Sierra. Soy particular, estoy en ${zone.name} y necesito ayuda con: `,
    });
    navigate({ page: 'contacto' });
  };

  const handleAskTechnicianFromArticle = (
    service: ServiceItem | undefined,
    articleTitle: string
  ) => {
    setContactIntent({
      label: service ? service.title : articleTitle,
      message: `Hola, Informática de la Sierra. He leído vuestra guía "${articleTitle}" y necesito ayuda con esto.`,
    });
    navigate({ page: 'contacto' });
  };

  const handleRequestCustomIntent = (intent: ContactIntent) => {
    setContactIntent(intent);
    navigate({ page: 'contacto' });
  };

  const activeService =
    route.page === 'service'
      ? SERVICES.find((s) => s.id === route.slug) || SERVICES[0]
      : null;

  const activeZone =
    route.page === 'zone'
      ? SERVICE_ZONES.find((z) => z.slug === route.slug) || SERVICE_ZONES[0]
      : null;

  const activeArticle =
    route.page === 'article'
      ? BLOG_ARTICLES.find((a) => a.slug === route.slug) || BLOG_ARTICLES[0]
      : null;

  return (
    <div
      id="inicio"
      data-ssr-route={buildPath(route)}
      className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]"
    >
      <Header currentRoute={route} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <>
            <HomeHero onNavigate={navigate} onRequestService={handleRequestService} />
            <AudienceSection onNavigate={navigate} />
            <AboutSection onNavigate={navigate} />
            <ReviewsSection />
            <CaseStudiesSection />
            <ZonesSection
              onNavigate={navigate}
              onSelectZone={(zone) => navigate({ page: 'zone', slug: zone.slug })}
            />
            <BlogSection variant="home" onNavigate={navigate} />
            <FaqSection />
          </>
        )}

        {route.page === 'about' && <AboutPageView onNavigate={navigate} />}

        {route.page === 'particulares' && (
          <AudiencePageView
            audience="particulares"
            onNavigate={navigate}
            onRequestService={handleRequestService}
          />
        )}

        {route.page === 'empresas' && (
          <AudiencePageView
            audience="empresas"
            onNavigate={navigate}
            onRequestService={handleRequestService}
            onRequestCustomIntent={handleRequestCustomIntent}
          />
        )}

        {route.page === 'services' && (
          <ServicesIndexPageView
            onNavigate={navigate}
            onRequestService={handleRequestService}
          />
        )}

        {route.page === 'service' && activeService && (
          <ServicePageView
            service={activeService}
            onNavigate={navigate}
            onRequestService={handleRequestService}
          />
        )}

        {route.page === 'zones' && (
          <ZonesIndexPageView
            onNavigate={navigate}
            onSelectZone={(zone) => navigate({ page: 'zone', slug: zone.slug })}
          />
        )}

        {route.page === 'zone' && activeZone && (
          <ZonePageView
            zone={activeZone}
            onNavigate={navigate}
            onRequestInZone={handleRequestInZone}
          />
        )}

        {route.page === 'blog' && <BlogIndexPageView onNavigate={navigate} />}

        {route.page === 'article' && activeArticle && (
          <BlogArticlePageView
            article={activeArticle}
            onNavigate={navigate}
            onAskTechnician={handleAskTechnicianFromArticle}
          />
        )}

        {route.page === 'soporteRemoto' && <RemoteSupportPage />}

        {route.page === 'contacto' && (
          <>
            <PageHeader
              crumbs={[{ label: 'Inicio', route: { page: 'home' } }, { label: 'Contacto' }]}
              onNavigate={navigate}
              headingId="contacto-heading"
              title="Contacto: pide visita a domicilio o soporte remoto"
              lead="Llámanos o escríbenos por WhatsApp. Vamos a tu casa u oficina sin cobrar el desplazamiento, o nos conectamos a tu ordenador en remoto."
            />
            <ContactSection
              contactIntent={contactIntent}
              onClearIntent={() => setContactIntent(null)}
            />
          </>
        )}

        {route.page === 'legal' && (
          <LegalPageView topic={route.topic} onNavigate={navigate} />
        )}

        {route.page === 'notFound' && <NotFoundPageView onNavigate={navigate} />}
        {route.page !== 'contacto' && route.page !== 'legal' && route.page !== 'soporteRemoto' && (
          <ClosingBand onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
