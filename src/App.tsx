import { useEffect, useState } from 'react';
import { ArrowRight, Building2, Home, MessageCircle, Phone } from 'lucide-react';
import { AboutPageView } from './components/AboutPageView';
import { AboutSection } from './components/AboutSection';
import { AudiencePageView } from './components/AudiencePageView';
import { BlogArticlePageView } from './components/BlogArticlePageView';
import { BlogSection } from './components/BlogSection';
import { ContactSection, type ContactIntent } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LegalModal, type LegalTopic } from './components/LegalModal';
import { ResilientImage } from './components/ResilientImage';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { ServicesSection } from './components/ServicesSection';
import { ZonePageView } from './components/ZonePageView';
import { ZonesSection } from './components/ZonesSection';
import { SERVICE_ZONES } from './data/locationsData';
import { BLOG_ARTICLES, BUSINESS_INFO, HERO_IMAGE, PROOF_METRICS } from './data/siteData';
import type { AppRoute, BlogArticle, ServiceItem, ServiceZone } from './types/site';
import { buildPath, parseRoute } from './utils/router';
import {
  clearDynamicSeo,
  updateSeoForAbout,
  updateSeoForArticle,
  updateSeoForAudience,
  updateSeoForBlogIndex,
  updateSeoForContact,
  updateSeoForZone,
} from './utils/seo';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRoute(window.location.pathname) : { page: 'home' }
  );
  const [selectedServiceDetail, setSelectedServiceDetail] = useState<ServiceItem | null>(null);
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);
  const [contactIntent, setContactIntent] = useState<ContactIntent | null>(null);

  // Keep state synced with browser Back/Forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update SEO metadata, canonical URL and JSON-LD for active route
  useEffect(() => {
    if (route.page === 'home') {
      clearDynamicSeo();
    } else if (route.page === 'about') {
      updateSeoForAbout();
    } else if (route.page === 'particulares' || route.page === 'empresas') {
      updateSeoForAudience(route.page);
    } else if (route.page === 'blog') {
      updateSeoForBlogIndex();
    } else if (route.page === 'contacto') {
      updateSeoForContact();
    } else if (route.page === 'zone') {
      const zone = SERVICE_ZONES.find((z) => z.slug === route.slug);
      if (zone) updateSeoForZone(zone);
      else clearDynamicSeo();
    } else if (route.page === 'article') {
      const article = BLOG_ARTICLES.find((a) => a.slug === route.slug);
      if (article) updateSeoForArticle(article);
      else clearDynamicSeo();
    }
  }, [route]);

  const navigate = (nextRoute: AppRoute, sectionId?: string) => {
    const nextPath = buildPath(nextRoute);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
    <div id="inicio" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && (
          <>
            {/* Hero Section: 2-Column Balanced Split + Proof Strip + Dual Audience Entry */}
            <section aria-labelledby="hero-heading" className="bg-[#F8FAFC]">
              <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-12 pb-14 md:pt-16 md:pb-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <p className="text-sm font-medium text-slate-600">
                      Galapagar · Sierra de Madrid y eje A-6 / M-607
                    </p>
                    <h1
                      id="hero-heading"
                      className="mt-3 text-[clamp(2.25rem,4vw,3.4rem)] font-bold tracking-tight text-slate-900 leading-[1.08]"
                    >
                      Reparación de ordenadores y soporte técnico en la Sierra y Madrid
                    </h1>
                    <p className="mt-5 text-base md:text-lg text-slate-600 leading-relaxed max-w-[54ch]">
                      Arreglamos tu portátil o PC de sobremesa, ampliamos a SSD, eliminamos virus,
                      mejoramos tu Wi-Fi y damos mantenimiento a empresas en Galapagar, El Escorial,
                      Villalba, Torrelodones, Sierra Norte y eje Norte / A-6.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3.5">
                      <button
                        type="button"
                        onClick={() => navigate({ page: 'contacto' })}
                        className="px-5 py-3 text-[15px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Reparar mi equipo
                      </button>
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                      >
                        <Phone className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>{BUSINESS_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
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

                {/* Full-Width 4-Column Quantitative Proof Strip */}
                <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-8">
                  {PROOF_METRICS.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-sm text-slate-600">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Two Dedicated Audience Entry Points: Particulares vs Empresas */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'particulares' })}
                    className="text-left p-6 md:p-7 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                        <Home className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Soy particular · Hogar y teletrabajo</span>
                      </div>
                      <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                        Reparar ordenador o portátil, cambio a SSD, limpieza de virus y mejora
                        de Wi-Fi en casa con desplazamiento gratuito en nuestra zona local.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1D4ED8] group-hover:text-[#1E40AF]">
                      <span>Entrar a servicios para particulares</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate({ page: 'empresas' })}
                    className="text-left p-6 md:p-7 bg-white border border-slate-200 hover:border-slate-300 rounded-xl transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
                        <Building2 className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                        <span>Soy empresa · Pymes y oficinas</span>
                      </div>
                      <p className="mt-2 text-[15px] text-slate-600 leading-relaxed">
                        Igualas de mantenimiento informático, redes y cableado estructurado,
                        copias de seguridad 3-2-1 y asistencia prioritaria 7 días.
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#1D4ED8] group-hover:text-[#1E40AF]">
                      <span>Entrar a soluciones para empresas</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </section>

            <ServicesSection
              onSelectServiceForDetail={setSelectedServiceDetail}
              onRequestService={(service) =>
                handleRequestService(
                  service,
                  service.audience === 'Empresa' ? 'Empresa' : 'Particular'
                )
              }
            />

            <ZonesSection
              onSelectZone={(zone) => navigate({ page: 'zone', slug: zone.slug })}
            />

            <AboutSection onNavigate={(r) => navigate(r)} />

            <BlogSection onOpenArticle={handleOpenArticle} />

            <FaqSection />

            <ContactSection
              contactIntent={contactIntent}
              onClearIntent={() => setContactIntent(null)}
            />
          </>
        )}

        {route.page === 'about' && (
          <AboutPageView onNavigate={(r) => navigate(r)} />
        )}

        {route.page === 'particulares' && (
          <AudiencePageView
            audience="particulares"
            onNavigate={(r) => navigate(r)}
            onSelectServiceDetail={setSelectedServiceDetail}
            onRequestService={handleRequestService}
          />
        )}

        {route.page === 'empresas' && (
          <AudiencePageView
            audience="empresas"
            onNavigate={(r) => navigate(r)}
            onSelectServiceDetail={setSelectedServiceDetail}
            onRequestService={handleRequestService}
          />
        )}

        {route.page === 'zone' && activeZone && (
          <ZonePageView
            zone={activeZone}
            onNavigate={(r) => navigate(r)}
            onRequestInZone={handleRequestInZone}
          />
        )}

        {route.page === 'blog' && (
          <div className="bg-white">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10">
              <nav aria-label="Migas de pan" className="text-sm text-slate-500 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'home' })}
                  className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
                >
                  Inicio
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-slate-900 font-medium">Blog técnico</span>
              </nav>
            </div>
            <BlogSection onOpenArticle={handleOpenArticle} />
          </div>
        )}

        {route.page === 'article' && activeArticle && (
          <BlogArticlePageView
            article={activeArticle}
            onNavigate={(r) => navigate(r)}
            onAskTechnician={handleAskTechnicianFromArticle}
          />
        )}

        {route.page === 'contacto' && (
          <div className="bg-white">
            <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-10">
              <nav aria-label="Migas de pan" className="text-sm text-slate-500 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'home' })}
                  className="hover:text-slate-900 hover:underline underline-offset-4 cursor-pointer"
                >
                  Inicio
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-slate-900 font-medium">Contacto</span>
              </nav>
            </div>
            <ContactSection
              contactIntent={contactIntent}
              onClearIntent={() => setContactIntent(null)}
            />
          </div>
        )}
      </main>

      <Footer onNavigate={navigate} onOpenLegal={setLegalTopic} />

      <ServiceDetailModal
        service={selectedServiceDetail}
        onClose={() => setSelectedServiceDetail(null)}
        onRequestService={(service) =>
          handleRequestService(
            service,
            service.audience === 'Empresa' ? 'Empresa' : 'Particular'
          )
        }
      />

      <LegalModal
        topic={legalTopic}
        onChangeTopic={setLegalTopic}
        onClose={() => setLegalTopic(null)}
      />
    </div>
  );
}
