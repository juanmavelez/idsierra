import { useEffect, useState } from 'react';
import { ArrowRight, Building2, Home, MessageCircle, Phone } from 'lucide-react';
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
import { LegalPageView } from './components/LegalPageView';
import { ResilientImage } from './components/ResilientImage';
import { ServicePageView } from './components/ServicePageView';
import { ServicesIndexPageView } from './components/ServicesIndexPageView';
import { ServicesSection } from './components/ServicesSection';
import { ZonePageView } from './components/ZonePageView';
import { ZonesIndexPageView } from './components/ZonesIndexPageView';
import { ZonesSection } from './components/ZonesSection';
import { SERVICE_ZONES } from './data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, HERO_IMAGE, PROOF_METRICS, SERVICES } from './data/siteData';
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
    <div id="inicio" className="min-h-screen flex flex-col bg-[#F4F7FC] text-[#0F172A]">
      <Header currentRoute={route} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <>
            <section
              aria-labelledby="hero-heading"
              className="bg-gradient-to-br from-[#1E1B4B] via-[#252262] to-[#17153B] text-white"
            >
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-12 pb-12 md:pt-16 md:pb-14">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-semibold bg-white/10 text-indigo-100 border border-white/15 w-fit">
                      Galapagar · Sierra de Madrid y eje A-6 / M-607
                    </p>
                    <h1
                      id="hero-heading"
                      className="mt-4 text-[clamp(2.25rem,4vw,3.4rem)] font-bold tracking-tight text-white leading-[1.08]"
                    >
                      Reparación de ordenadores y soporte técnico en la Sierra y Madrid
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-indigo-100/85 leading-relaxed max-w-[54ch]">
                      En {BUSINESS_INFO.brandFullName} ({BUSINESS_INFO.name}) arreglamos tu
                      portátil o PC de sobremesa, ampliamos a SSD, eliminamos virus, mejoramos tu
                      Wi-Fi y damos mantenimiento a empresas en Galapagar, El Escorial, Villalba,
                      Torrelodones, Sierra Norte y eje Norte / A-6.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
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

                  <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-[410px] rounded-xl overflow-hidden border border-white/15 bg-[#17153B] shadow-xl">
                    <ResilientImage
                      src={HERO_IMAGE.src}
                      alt={HERO_IMAGE.alt}
                      fallbackLabel="ID Sierra – Reparación y soporte informático en la Sierra y Madrid"
                      loading="eager"
                      fetchPriority="high"
                      width={HERO_IMAGE.width}
                      height={HERO_IMAGE.height}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  {PROOF_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-4 rounded-xl bg-white/[0.07] border border-white/15"
                    >
                      <div className="font-display text-2xl md:text-[28px] font-semibold tracking-tight text-white tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-sm text-indigo-100/80">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section aria-label="Elige tu perfil" className="bg-[#F4F7FC] py-10 md:py-12">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <AppLink
                  route={{ page: 'particulares' }}
                  onNavigate={navigate}
                  className="text-left p-6 md:p-7 bg-white border border-[#DDE5F4] hover:border-[#4338CA] rounded-xl transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-900">
                      <span className="p-1.5 rounded-lg bg-[#EEF2FF] text-[#4338CA]">
                        <Home className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>Soy particular · Hogar y teletrabajo</span>
                    </div>
                    <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                      Reparar ordenador o portátil, cambio a SSD, limpieza de virus y mejora
                      de Wi-Fi en casa con desplazamiento gratuito en nuestra zona local.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] group-hover:text-[#3730A3]">
                    <span>Entrar a servicios para particulares</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </AppLink>

                <AppLink
                  route={{ page: 'empresas' }}
                  onNavigate={navigate}
                  className="text-left p-6 md:p-7 bg-white border border-[#DDE5F4] hover:border-[#4338CA] rounded-xl transition-colors flex flex-col justify-between gap-4 group"
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-900">
                      <span className="p-1.5 rounded-lg bg-[#EEF2FF] text-[#4338CA]">
                        <Building2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <span>Soy empresa · Pymes y oficinas</span>
                    </div>
                    <p className="mt-2.5 text-[15px] text-slate-600 leading-relaxed">
                      Igualas de mantenimiento informático, redes y cableado estructurado,
                      copias de seguridad 3-2-1 y asistencia prioritaria 7 días.
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#4338CA] group-hover:text-[#3730A3]">
                    <span>Entrar a soluciones para empresas</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </AppLink>
              </div>
            </section>

            <ServicesSection
              onNavigate={navigate}
              onRequestService={(service) =>
                handleRequestService(
                  service,
                  service.audience === 'Empresa' ? 'Empresa' : 'Particular'
                )
              }
            />

            <ZonesSection
              onNavigate={navigate}
              onSelectZone={(zone) => navigate({ page: 'zone', slug: zone.slug })}
            />

            <AboutSection onNavigate={navigate} />

            <BlogSection onNavigate={navigate} onOpenArticle={handleOpenArticle} />

            <FaqSection />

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
              <nav aria-label="Migas de pan" className="text-sm text-slate-500 flex items-center gap-2">
                <AppLink
                  route={{ page: 'home' }}
                  onNavigate={navigate}
                  className="hover:text-slate-900 hover:underline underline-offset-4"
                >
                  Inicio
                </AppLink>
                <span aria-hidden="true">/</span>
                <span className="text-slate-900 font-medium">Blog técnico</span>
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
          <div className="bg-white">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10">
              <nav aria-label="Migas de pan" className="text-sm text-slate-500 flex items-center gap-2">
                <AppLink
                  route={{ page: 'home' }}
                  onNavigate={navigate}
                  className="hover:text-slate-900 hover:underline underline-offset-4"
                >
                  Inicio
                </AppLink>
                <span aria-hidden="true">/</span>
                <span className="text-slate-900 font-medium">Contacto</span>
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
