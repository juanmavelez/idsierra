import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  HardDrive,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { AboutPageView } from './components/AboutPageView';
import { AboutSection } from './components/AboutSection';
import { AppLink } from './components/AppLink';
import { AudiencePageView } from './components/AudiencePageView';
import { BlogArticlePageView } from './components/BlogArticlePageView';
import { BlogSection } from './components/BlogSection';
import { ContactSection, type ContactIntent } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeTriageStrip } from './components/HomeTriageStrip';
import { LegalPageView } from './components/LegalPageView';
import { ServicePageView } from './components/ServicePageView';
import { ServicesIndexPageView } from './components/ServicesIndexPageView';
import { ZonePageView } from './components/ZonePageView';
import { ZonesIndexPageView } from './components/ZonesIndexPageView';
import { ZonesSection } from './components/ZonesSection';
import { SERVICE_ZONES } from './data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, PROOF_METRICS, SERVICES } from './data/siteData';
import type { AppRoute, BlogArticle, ServiceItem, ServiceZone } from './types/site';
import { buildPath, parseRoute } from './utils/router';
import { applySeoToDocument } from './utils/seo';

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

  useEffect(() => {
    applySeoToDocument(route);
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
      message: `Hola ID Sierra, soy ${clientType.toLowerCase()} y necesito información o reparación para: ${service.title}.`,
    });
    navigate({ page: 'contacto' });
  };

  const handleRequestInZone = (
    zone: ServiceZone,
    clientType: 'Particular' | 'Empresa'
  ) => {
    setContactIntent({
      label: `${zone.name} (${clientType})`,
      message: `Hola ID Sierra, necesito soporte informático para ${clientType.toLowerCase()} en ${zone.name}. El problema o necesidad es: `,
    });
    navigate({ page: 'contacto' });
  };

  const handleAskTechnicianFromArticle = (
    service: ServiceItem | undefined,
    articleTitle: string
  ) => {
    setContactIntent({
      label: service ? service.title : articleTitle,
      message: `Hola ID Sierra, he leído vuestra guía "${articleTitle}" y necesito ayuda técnica con mi equipo.`,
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

  const handleOpenArticle = (article: BlogArticle) => {
    navigate({ page: 'article', slug: article.slug });
  };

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
            {/* Hero Section: Clean Dark Slate + Blue/Green Accents + Direct Console */}
            <section
              aria-labelledby="hero-heading"
              className="bg-[#0F172A] text-white sierra-topo-dark"
            >
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10 pb-10 md:pt-14 md:pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="lg:col-span-7 flex flex-col justify-center">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#10B981]/15 text-[#6EE7B7] border border-[#10B981]/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" aria-hidden="true" />
                        <span>Taller en Galapagar · Calle Ónice, 24</span>
                      </span>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-[#E2E8F0] border border-white/15">
                        0 € desplazamiento local
                      </span>
                    </div>

                    <h1
                      id="hero-heading"
                      className="mt-4 text-[clamp(2.15rem,3.8vw,3.25rem)] font-bold tracking-tight text-white leading-[1.08]"
                    >
                      Reparación de ordenadores y soporte técnico en la Sierra y Madrid
                    </h1>
                    <p className="mt-4 text-base md:text-lg text-[#CBD5E1] leading-relaxed max-w-[54ch]">
                      En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) reparamos tu
                      portátil o PC, ampliamos a SSD sin borrar tus datos, estabilizamos redes
                      Wi-Fi y llevamos el mantenimiento IT de empresas. Trato directo sin centralitas.
                    </p>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <AppLink
                        route={{ page: 'contacto' }}
                        onNavigate={navigate}
                        className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Solicitar diagnóstico</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </AppLink>
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                        <span>{BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>

                  {/* Photo-free Direct Assistance Console */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-[#162032]/95 border border-white/15 p-5 sm:p-6 shadow-2xl space-y-4">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[#6EE7B7]">
                          <span className="w-2 h-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                          <span>Atención directa · Sin centralitas</span>
                        </span>
                        <span className="text-[#CBD5E1] font-mono">Lun–Vie 09–20</span>
                      </div>

                      <div className="space-y-2.5">
                        <AppLink
                          route={{ page: 'service', slug: 'reparacion-mantenimiento' }}
                          onNavigate={navigate}
                          className="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#38BDF8]/40 transition-colors flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="p-2 rounded-lg bg-[#2563EB]/25 text-[#60A5FA] shrink-0">
                              <HardDrive className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-white group-hover:text-[#60A5FA] transition-colors">
                                Portátil o PC lento / no enciende
                              </div>
                              <div className="text-xs text-[#CBD5E1]">
                                Cambio a SSD, RAM y limpieza · 24–72 h
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white shrink-0" aria-hidden="true" />
                        </AppLink>

                        <AppLink
                          route={{ page: 'service', slug: 'igualas-mantenimiento' }}
                          onNavigate={navigate}
                          className="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#10B981]/40 transition-colors flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="p-2 rounded-lg bg-[#10B981]/20 text-[#6EE7B7] shrink-0">
                              <Building2 className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-white group-hover:text-[#6EE7B7] transition-colors">
                                Empresas e igualas IT (7 días)
                              </div>
                              <div className="text-xs text-[#CBD5E1]">
                                Redes, TPV, copias 3-2-1 y soporte prioritario
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-[#94A3B8] group-hover:text-white shrink-0" aria-hidden="true" />
                        </AppLink>

                        <a
                          href={BUSINESS_INFO.remoteToolUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-[#38BDF8]/40 transition-colors flex items-center justify-between gap-3 group"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="p-2 rounded-lg bg-[#38BDF8]/15 text-[#38BDF8] shrink-0">
                              <Laptop className="w-4 h-4" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                                Sesión remota {BUSINESS_INFO.remoteToolName}
                              </div>
                              <div className="text-xs text-[#CBD5E1]">
                                Código temporal de 9 dígitos bajo tu control
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38BDF8] shrink-0" aria-hidden="true" />
                        </a>
                      </div>

                      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
                          <span>Sierra Noroeste, Norte y Madrid A-6</span>
                        </span>
                        <AppLink
                          route={{ page: 'zones' }}
                          onNavigate={navigate}
                          className="font-semibold text-[#38BDF8] hover:text-[#7DD3FC]"
                        >
                          Ver zonas →
                        </AppLink>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compact 4-Column Quantitative Proof Strip */}
                <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
                  {PROOF_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 sm:p-4 rounded-xl bg-white/[0.06] border border-white/12"
                    >
                      <div className="font-display text-xl md:text-2xl font-semibold tracking-tight text-white tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-xs sm:text-sm text-[#CBD5E1]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Streamlined Triage + Asymmetric Audience Flagship Bento */}
            <HomeTriageStrip
              onNavigate={navigate}
              onRequestService={handleRequestService}
            />

            {/* Soft Gray Coverage Strip */}
            <ZonesSection
              onNavigate={navigate}
              onSelectZone={(zone) => navigate({ page: 'zone', slug: zone.slug })}
            />

            {/* Crisp White Editorial Process & Workshop Protocol */}
            <AboutSection onNavigate={navigate} />

            {/* Light Gray Curated Guides Strip */}
            <BlogSection
              variant="home"
              onNavigate={navigate}
              onOpenArticle={handleOpenArticle}
            />

            {/* Crisp White FAQ Section */}
            <FaqSection />

            {/* Soft Gray Contact & Topographic Coverage Map */}
            <ContactSection
              contactIntent={contactIntent}
              onClearIntent={() => setContactIntent(null)}
            />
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

        {route.page === 'blog' && (
          <div className="bg-white">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10">
              <nav aria-label="Migas de pan" className="text-sm text-[#475569] flex items-center gap-2">
                <AppLink
                  route={{ page: 'home' }}
                  onNavigate={navigate}
                  className="hover:text-[#0F172A] hover:underline underline-offset-4"
                >
                  Inicio
                </AppLink>
                <span aria-hidden="true">/</span>
                <span className="text-[#0F172A] font-medium">Blog técnico</span>
              </nav>
            </div>
            <BlogSection onNavigate={navigate} onOpenArticle={handleOpenArticle} headingAs="h1" />
          </div>
        )}

        {route.page === 'article' && activeArticle && (
          <BlogArticlePageView
            article={activeArticle}
            onNavigate={navigate}
            onAskTechnician={handleAskTechnicianFromArticle}
          />
        )}

        {route.page === 'contacto' && (
          <div className="bg-[#F1F5F9]">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10">
              <nav aria-label="Migas de pan" className="text-sm text-[#475569] flex items-center gap-2">
                <AppLink
                  route={{ page: 'home' }}
                  onNavigate={navigate}
                  className="hover:text-[#0F172A] hover:underline underline-offset-4"
                >
                  Inicio
                </AppLink>
                <span aria-hidden="true">/</span>
                <span className="text-[#0F172A] font-medium">Contacto</span>
              </nav>
            </div>
            <ContactSection
              contactIntent={contactIntent}
              onClearIntent={() => setContactIntent(null)}
              headingAs="h1"
            />
          </div>
        )}

        {route.page === 'legal' && (
          <LegalPageView topic={route.topic} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
