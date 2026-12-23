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
    title: 'Wi-Fi y cableado',
    meta: 'Chalets · Oficinas',
    tone: 'bg-[#E0F2FE] text-[#0369A1]',
  },
  {
    id: 'recuperacion-avanzada-datos',
    title: 'Recuperación de datos',
    meta: 'Discos · SSD · USB',
    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
  },
  {
    id: 'equipos-reacondicionados-montaje-medida',
    title: 'Ordenadores a medida',
    meta: 'Reacondicionados y montaje',
    tone: 'bg-[#ECFDF5] text-[#047857]',
  },
  {
    id: 'nube-copias-seguridad',
    title: 'Nube y copias de seguridad',
    meta: 'Contra ransomware',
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
          title="¿Es para casa o para tu empresa?"
          lead="En casa arreglamos tu ordenador y tu Wi-Fi. En la empresa nos ocupamos del mantenimiento de todos los equipos."
          action={
            <TextLink route={{ page: 'services' }} onNavigate={onNavigate}>
              Ver los {SERVICES.length} servicios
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
              Reparación de ordenadores, portátiles y Wi-Fi a domicilio
            </h3>
            <p className="text-[17px] leading-relaxed text-[#334155]">
              Vamos a tu casa cuando el ordenador va lento, no arranca o se calienta, o cuando el
              Wi-Fi no llega a todas las plantas.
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
                <span>Si es un fallo de software, lo vemos en remoto al momento</span>
              </li>
            </ul>
            <div className="mt-auto pt-2.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
              <AppLink
                route={{ page: 'particulares' }}
                onNavigate={onNavigate}
                className={buttonClass({ kind: 'nav', size: 'lg' })}
              >
                <span>Ver servicios para particulares</span>
                <ForwardArrow />
              </AppLink>
              <span className="text-[15px] font-bold text-[#065F46]">0 € de desplazamiento en la zona</span>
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
              Mantenimiento informático, redes y copias de seguridad para tu empresa
            </h3>
            <p className="text-[17px] leading-relaxed text-[#CBD5E1]">
              Tu departamento de informática sin tenerlo en plantilla, para despachos, clínicas y
              oficinas de la Sierra y Madrid. Sin permanencias rígidas.
            </p>
            <ul className="flex flex-col gap-2.5 text-base leading-snug text-[#F1F5F9]">
              <li className="flex gap-2.5">
                <Check
                  className="w-5 h-5 shrink-0 mt-0.5 text-[#6EE7B7]"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>Revisamos ordenadores, servidores, TPV y VPN antes de que fallen</span>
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
                <span>Ver servicios para empresas</span>
                <ForwardArrow />
              </AppLink>
              <span className="text-[15px] font-bold text-[#7DD3FC]">
                7 días · en tu oficina y en remoto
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
