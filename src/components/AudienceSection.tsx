import { Building2, Check, Home } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { getServiceIcon } from '../utils/categoryTheme';
import { AppLink } from './AppLink';
import { buttonClass, ForwardArrow, TextLink } from './Button';
import { SectionHeader } from './SectionHeader';

interface AudienceSectionProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const SPECIALTY_LINKS = [
  {
    id: 'redes-cableado-estructurado',
    title: 'Redes Wi-Fi y Cat6',
    meta: 'Chalets · Oficinas',
    tone: 'bg-[#E0F2FE] text-[#0369A1]',
  },
  {
    id: 'recuperacion-avanzada-datos',
    title: 'Recuperación de datos',
    meta: 'HDD · SSD · USB',
    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
  },
  {
    id: 'equipos-reacondicionados-montaje-medida',
    title: 'Equipos y montaje PC',
    meta: 'Pro + a medida',
    tone: 'bg-[#ECFDF5] text-[#047857]',
  },
  {
    id: 'nube-copias-seguridad',
    title: 'Nube y Backup 3-2-1',
    meta: 'Anti-ransomware',
    tone: 'bg-[#F1F5F9] text-[#0F172A]',
  },
] as const;

export function AudienceSection({ onNavigate }: AudienceSectionProps) {
  return (
    <section aria-labelledby="perfil-heading" className="bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24">
        <SectionHeader
          className="mb-10"
          label="Para quién"
          id="perfil-heading"
          title="Elige tu perfil de atención"
          lead="Atención directa para hogar y teletrabajo o mantenimiento integral para empresas."
          action={
            <TextLink route={{ page: 'services' }} onNavigate={onNavigate}>
              Ver los {SERVICES.length} servicios completos
            </TextLink>
          }
        />

        <div className="flex flex-wrap gap-6">
          <article className="flex-[1_1_440px] min-w-0 flex flex-col gap-[18px] rounded-[28px] bg-[#ECFDF5] p-7 md:p-10">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-[#047857] text-white shrink-0"
              >
                <Home className="w-[26px] h-[26px]" strokeWidth={2} />
              </span>
              <span className="text-base font-bold text-[#065F46]">Particulares y teletrabajo</span>
            </div>
            <h3 className="text-[28px] leading-[1.15] tracking-[-0.02em] font-bold">
              Reparación de ordenadores, portátiles y Wi-Fi en casa
            </h3>
            <p className="text-[17px] leading-relaxed text-[#334155]">
              Soluciones rápidas para equipos lentos, fallos de arranque, limpieza térmica o mala
              cobertura Wi-Fi en viviendas de varias plantas.
            </p>
            <ul className="flex flex-col gap-2.5 text-base leading-snug">
              <li className="flex gap-2.5">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>Conservamos tus fotos, documentos y certificados digitales</span>
              </li>
              <li className="flex gap-2.5">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#047857]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>Asistencia en domicilio o remota inmediata con Splashtop SOS</span>
              </li>
            </ul>
            <div className="mt-auto pt-2.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
              <AppLink
                route={{ page: 'particulares' }}
                onNavigate={onNavigate}
                className={buttonClass({ kind: 'nav', size: 'lg' })}
              >
                <span>Entrar a servicios para particulares</span>
                <ForwardArrow />
              </AppLink>
              <span className="text-[15px] font-bold text-[#065F46]">0 € desplazamiento local</span>
            </div>
          </article>

          <article className="flex-[1_1_440px] min-w-0 flex flex-col gap-[18px] rounded-[28px] bg-[#0F172A] p-7 md:p-10 text-white">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-[52px] h-[52px] rounded-[14px] bg-[#2563EB] text-white shrink-0"
              >
                <Building2 className="w-[26px] h-[26px]" strokeWidth={2} />
              </span>
              <span className="text-base font-bold text-[#7DD3FC]">Empresas, comercios y pymes</span>
            </div>
            <h3 className="text-[28px] leading-[1.15] tracking-[-0.02em] font-bold">
              Igualas de mantenimiento IT, cableado rack y backup 3-2-1
            </h3>
            <p className="text-[17px] leading-relaxed text-[#CBD5E1]">
              Un departamento informático externo de confianza para despachos, clínicas y oficinas de
              la Sierra y Madrid, sin permanencias rígidas.
            </p>
            <ul className="flex flex-col gap-2.5 text-base leading-snug text-[#F1F5F9]">
              <li className="flex gap-2.5">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>Mantenimiento preventivo de puestos, servidores, TPV y redes VPN</span>
              </li>
              <li className="flex gap-2.5">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>Copias de seguridad automáticas frente a averías o ransomware</span>
              </li>
            </ul>
            <div className="mt-auto pt-2.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
              <AppLink
                route={{ page: 'empresas' }}
                onNavigate={onNavigate}
                className={buttonClass({ kind: 'nav', size: 'lg', onDark: true })}
              >
                <span>Explorar soluciones para empresas</span>
                <ForwardArrow />
              </AppLink>
              <span className="text-[15px] font-bold text-[#7DD3FC]">
                Soporte 7 días · in situ y remoto
              </span>
            </div>
          </article>
        </div>

        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-[#E2E8F0]">
          {SPECIALTY_LINKS.map((item) => {
            const Icon = getServiceIcon(item.id);
            return (
              <li key={item.id}>
                <AppLink
                  route={{ page: 'service', slug: item.id }}
                  onNavigate={onNavigate}
                  className="card-lift flex items-center gap-3.5 py-5 pr-4 text-[#0F172A]"
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex items-center justify-center w-11 h-11 rounded-xl shrink-0 ${item.tone}`}
                  >
                    <Icon className="w-[22px] h-[22px]" strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-base font-bold">{item.title}</span>
                    <span className="block text-[15px] text-[#475569]">{item.meta}</span>
                  </span>
                </AppLink>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
