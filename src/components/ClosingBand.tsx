import { Laptop, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { OutwardArrow, TextLink } from './Button';
import { SectionHeader } from './SectionHeader';

interface ClosingBandProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
}

const TILE =
  'btn-lift flex-[1_1_300px] min-w-0 flex flex-col gap-2.5 p-7 rounded-3xl text-white';

export function ClosingBand({ onNavigate }: ClosingBandProps) {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="bg-[#0F172A] text-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 pt-14 md:pt-24 pb-10 md:pb-14">
        <SectionHeader
          accent="dark"
          label="Atención directa"
          id="contacto-heading"
          title="Contacto y soporte remoto en Galapagar y la Sierra"
          lead="Llámanos directamente o escríbenos por WhatsApp para concertar reparación, visita a domicilio sin coste de desplazamiento local o iniciar una sesión de soporte remoto."
        />
        <div className="mt-10 flex flex-wrap gap-5">
          <a
            href={BUSINESS_INFO.phoneHref}
            className={`${TILE} bg-[#2563EB] hover:bg-[#1D4ED8] shadow-[0_5px_0_#1E40AF]`}
          >
            <span className="flex items-center gap-2.5 text-base font-bold">
              <Phone className="w-[22px] h-[22px]" strokeWidth={2.2} aria-hidden="true" />
              Llamar
            </span>
            <span className="font-display text-[34px] font-extrabold tracking-[-0.02em] leading-[1.1] tabular-nums">
              {BUSINESS_INFO.phoneDisplay}
            </span>
            <span className="text-base leading-snug">{BUSINESS_INFO.hoursSummary}</span>
          </a>
          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${TILE} bg-[#047857] hover:bg-[#065F46] shadow-[0_5px_0_#065F46]`}
          >
            <span className="flex items-center gap-2.5 text-base font-bold">
              <MessageCircle className="w-[22px] h-[22px]" strokeWidth={2.2} aria-hidden="true" />
              WhatsApp
            </span>
            <span className="font-display text-[26px] font-extrabold tracking-[-0.02em] leading-[1.15]">
              Escribir por WhatsApp
            </span>
            <span className="text-base leading-snug">
              Puedes enviarnos una foto de la pantalla o error por WhatsApp y te orientamos al
              momento.
            </span>
          </a>
          <a
            href={BUSINESS_INFO.remoteToolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${TILE} hover:bg-white/10 shadow-[inset_0_0_0_2px_rgba(255,255,255,0.32)]`}
          >
            <span className="flex items-center gap-2.5 text-base font-bold text-[#7DD3FC]">
              <Laptop className="w-[22px] h-[22px]" strokeWidth={2.2} aria-hidden="true" />
              Soporte remoto
            </span>
            <span className="flex items-center gap-2.5 font-display text-[26px] font-extrabold tracking-[-0.02em] leading-[1.15]">
              Abrir {BUSINESS_INFO.remoteToolName}
              <OutwardArrow className="w-[22px] h-[22px]" />
            </span>
            <span className="text-base leading-snug text-[#CBD5E1]">
              Código temporal de 9 dígitos bajo tu control.
            </span>
          </a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-base text-[#CBD5E1]">
          <address className="not-italic">
            {BUSINESS_INFO.address} · {BUSINESS_INFO.cityLine} · atención en base con cita previa
          </address>
          <TextLink route={{ page: 'contacto' }} onNavigate={onNavigate} tone="dark">
            Ver mapa, horario y correo
          </TextLink>
        </div>
      </div>
    </section>
  );
}
