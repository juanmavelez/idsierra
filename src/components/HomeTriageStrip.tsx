import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Building2, Check, Home, Stethoscope } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { AppLink } from './AppLink';
import { ScrollableTabs } from './ScrollableTabs';

interface HomeTriageStripProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType?: 'Particular' | 'Empresa') => void;
}

const SYMPTOMS = [
  {
    id: 'Ordenador lento',
    serviceId: 'reparacion-mantenimiento',
    clientType: 'Particular' as const,
    badge: '24 – 48 h · Presupuesto previo',
    channel: 'Taller en Galapagar o recogida sin coste local',
    summary:
      'Clonamos tu disco actual a un SSD NVMe y ampliamos RAM conservando tus documentos, fotos, correo y certificados digitales sin reinstalar desde cero.',
  },
  {
    id: 'No enciende / pantalla negra',
    serviceId: 'reparacion-mantenimiento',
    clientType: 'Particular' as const,
    badge: '24 – 72 h · Diagnóstico en banco',
    channel: 'Revisión de placa, fuente o fallo tras actualización',
    summary:
      'Diagnosticamos alimentación, memoria y arranque antes de sustituir piezas. Si no compensa reparar frente a un equipo nuevo o reacondicionado, te lo indicamos.',
  },
  {
    id: 'Wi-Fi débil en chalet',
    serviceId: 'redes-cableado-estructurado',
    clientType: 'Particular' as const,
    badge: '1 – 2 jornadas · Estudio in situ',
    channel: 'Puntos de acceso cableados Cat6 y Mesh sin zonas muertas',
    summary:
      'Sustituimos repetidores de enchufe inestables por red cableada Ethernet o puntos de acceso integrados directamente con tu router de fibra actual.',
  },
  {
    id: 'Mantenimiento pyme',
    serviceId: 'igualas-mantenimiento',
    clientType: 'Empresa' as const,
    badge: 'Disponibilidad 7 días · Cuota a medida',
    channel: 'Soporte remoto Splashtop SOS + presencial en oficina',
    summary:
      'Supervisión preventiva de equipos, servidores, copias de seguridad 3-2-1, TPV y teletrabajo VPN con trato directo con el técnico que conoce tu red.',
  },
  {
    id: 'Recuperar archivos',
    serviceId: 'recuperacion-avanzada-datos',
    clientType: 'Particular' as const,
    badge: 'Diagnóstico sin escritura · Confidencial',
    channel: 'HDD, SSD, USB y tarjetas dañadas o formateadas',
    summary:
      'Apaga el disco si hace ruido y evita reescribir encima. Evaluamos el fallo lógico mediante clonación segura sector a sector y coordinamos laboratorio si hay daño mecánico.',
  },
] as const;

const SPECIALTY_LINKS = [
  { id: 'redes-cableado-estructurado', title: 'Redes Wi-Fi y Cat6', meta: 'Chalets · Oficinas' },
  { id: 'recuperacion-avanzada-datos', title: 'Recuperación de datos', meta: 'HDD · SSD · USB' },
  { id: 'equipos-reacondicionados-montaje-medida', title: 'Equipos y montaje PC', meta: 'Pro + a medida' },
  { id: 'nube-copias-seguridad', title: 'Nube y Backup 3-2-1', meta: 'Anti-ransomware' },
] as const;

export function HomeTriageStrip({ onNavigate, onRequestService }: HomeTriageStripProps) {
  const [selectedSymptom, setSelectedSymptom] = useState<(typeof SYMPTOMS)[number]['id']>(
    SYMPTOMS[0].id
  );

  const activeCase = SYMPTOMS.find((s) => s.id === selectedSymptom) || SYMPTOMS[0];
  const matchedService = SERVICES.find((s) => s.id === activeCase.serviceId) || SERVICES[0];

  return (
    <section
      aria-labelledby="soluciones-heading"
      className="py-14 md:py-20 bg-[#F8FAFC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
        {/* 1. Interactive Symptom Triage Box */}
        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 shadow-xs space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#047857]">
                <Stethoscope className="w-4 h-4" aria-hidden="true" />
                <span>Diagnóstico rápido</span>
              </div>
              <h2
                id="soluciones-heading"
                className="mt-1.5 text-2xl md:text-3xl font-semibold tracking-tight text-[#0F172A]"
              >
                ¿Qué problema quieres resolver hoy?
              </h2>
            </div>
            <p className="text-sm text-[#475569] max-w-md">
              Selecciona tu situación para ver plazo habitual, modalidad de atención y presupuesto previo.
            </p>
          </div>

          <ScrollableTabs
            items={SYMPTOMS.map((s) => s.id)}
            activeItem={selectedSymptom}
            onSelect={setSelectedSymptom}
            ariaLabel="Seleccionar síntoma o necesidad informática"
          />

          <div className="p-5 md:p-6 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="px-2.5 py-0.5 rounded-full font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                  {activeCase.badge}
                </span>
                <span className="font-medium text-[#334155]">{activeCase.channel}</span>
              </div>
              <p className="text-[15px] sm:text-base text-[#0F172A] leading-relaxed">
                {activeCase.summary}
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
              <AppLink
                route={{ page: 'service', slug: matchedService.id }}
                onNavigate={onNavigate}
                className="px-4 py-2.5 text-sm font-medium text-[#0F172A] bg-white border border-[#CBD5E1] hover:border-[#2563EB] hover:text-[#2563EB] rounded-lg transition-colors whitespace-nowrap"
              >
                Ver detalles
              </AppLink>
              <button
                type="button"
                onClick={() => onRequestService(matchedService, activeCase.clientType)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Consultar este caso</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 2. Asymmetric Audience Flagship Duo (Crisp White vs. Clean Black-Slate) */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0F172A]">
                Elige tu perfil de atención
              </h3>
              <p className="mt-1 text-sm sm:text-[15px] text-[#475569]">
                Atención directa para hogar y teletrabajo o mantenimiento integral para empresas.
              </p>
            </div>
            <AppLink
              route={{ page: 'services' }}
              onNavigate={onNavigate}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <span>Ver los 9 servicios completos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Home / Particular Card: Pure White */}
            <article className="p-6 md:p-8 bg-white border border-[#E2E8F0] rounded-2xl flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0]">
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Particulares y teletrabajo</span>
                  </span>
                  <span className="text-xs font-mono text-[#475569]">0 € desplazamiento local</span>
                </div>
                <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-[#0F172A]">
                  Reparación de ordenadores, portátiles y Wi-Fi en casa
                </h4>
                <p className="text-[15px] text-[#475569] leading-relaxed">
                  Soluciones rápidas para equipos lentos, fallos de arranque, limpieza térmica o mala cobertura Wi-Fi en viviendas de varias plantas.
                </p>
                <ul className="space-y-2 text-sm text-[#334155]">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#059669] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Conservamos tus fotos, documentos y certificados digitales</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#059669] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Asistencia en domicilio o remota inmediata con Splashtop SOS</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                <AppLink
                  route={{ page: 'particulares' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>Entrar a servicios para particulares</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
                <span className="text-xs font-medium text-[#047857]">En el día / 24 h</span>
              </div>
            </article>

            {/* Business / Empresas Card: Clean Obsidian Slate Contrast Anchor */}
            <article className="p-6 md:p-8 bg-[#0F172A] text-white border border-[#1E293B] rounded-2xl flex flex-col justify-between gap-6 sierra-topo-dark">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#38BDF8]/15 text-[#7DD3FC] border border-[#38BDF8]/30">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Empresas, comercios y pymes</span>
                  </span>
                  <span className="text-xs font-mono text-[#94A3B8]">Soporte 7 días</span>
                </div>
                <h4 className="text-xl md:text-2xl font-semibold tracking-tight text-white">
                  Igualas de mantenimiento IT, cableado rack y backup 3-2-1
                </h4>
                <p className="text-[15px] text-[#CBD5E1] leading-relaxed">
                  Un departamento informático externo de confianza para despachos, clínicas y oficinas de la Sierra y Madrid, sin permanencias rígidas.
                </p>
                <ul className="space-y-2 text-sm text-[#E2E8F0]">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#6EE7B7] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Mantenimiento preventivo de puestos, servidores, TPV y redes VPN</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#6EE7B7] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Copias de seguridad automáticas frente a averías o ransomware</span>
                  </li>
                </ul>
              </div>
              <div className="pt-4 border-t border-white/15 flex items-center justify-between gap-4">
                <AppLink
                  route={{ page: 'empresas' }}
                  onNavigate={onNavigate}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC]"
                >
                  <span>Explorar soluciones para empresas</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </AppLink>
                <span className="text-xs font-medium text-[#6EE7B7]">In situ + remoto</span>
              </div>
            </article>
          </div>

          {/* 3. Compact 4-Specialty Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {SPECIALTY_LINKS.map((item) => (
              <AppLink
                key={item.id}
                route={{ page: 'service', slug: item.id }}
                onNavigate={onNavigate}
                className="p-4 rounded-xl bg-white border border-[#E2E8F0] hover:border-[#2563EB] transition-colors flex items-start justify-between gap-2 group"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-[#475569]">{item.meta}</div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#64748B] group-hover:text-[#2563EB] shrink-0 mt-0.5 transition-colors"
                  aria-hidden="true"
                />
              </AppLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
