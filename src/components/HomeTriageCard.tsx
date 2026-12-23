import { useState } from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import type { AppRoute, ServiceItem } from '../types/site';
import { buttonClass, ForwardArrow, TextLink } from './Button';

interface HomeTriageCardProps {
  onNavigate: (route: AppRoute, sectionId?: string) => void;
  onRequestService: (service: ServiceItem, clientType?: 'Particular' | 'Empresa') => void;
}

const SYMPTOMS = [
  {
    id: 'Ordenador lento',
    serviceId: 'reparacion-mantenimiento',
    clientType: 'Particular' as const,
    badge: '24 – 48 h · Presupuesto previo',
    channel: 'Lo recogemos en tu casa sin coste o lo traes al taller',
    summary:
      'Pasamos tu disco a un SSD y ampliamos la memoria. Conservas documentos, fotos, correo y certificados, sin reinstalar desde cero.',
  },
  {
    id: 'No enciende',
    serviceId: 'reparacion-mantenimiento',
    clientType: 'Particular' as const,
    badge: '24 – 72 h · Diagnóstico en taller',
    channel: 'Placa, fuente o fallo tras una actualización',
    summary:
      'Revisamos alimentación, memoria y arranque antes de cambiar piezas. Si sale más a cuenta un equipo nuevo o reacondicionado, te lo decimos.',
  },
  {
    id: 'Wi-Fi débil',
    serviceId: 'redes-cableado-estructurado',
    clientType: 'Particular' as const,
    badge: '1 – 2 jornadas · Estudio en tu casa',
    channel: 'Wi-Fi en toda la casa, sin zonas muertas',
    summary:
      'Vamos a tu casa, vemos dónde falla la señal y cambiamos los repetidores de enchufe por puntos de acceso con cable, conectados a tu router de fibra.',
  },
  {
    id: 'Mantenimiento pyme',
    serviceId: 'igualas-mantenimiento',
    clientType: 'Empresa' as const,
    badge: 'Disponibilidad 7 días · Cuota a medida',
    channel: 'En remoto con Splashtop SOS y en tu oficina',
    summary:
      'Cuidamos equipos, servidores, copias de seguridad, TPV y VPN de teletrabajo. Hablas siempre con el técnico que conoce tu red.',
  },
  {
    id: 'Recuperar archivos',
    serviceId: 'recuperacion-avanzada-datos',
    clientType: 'Particular' as const,
    badge: 'Sin escribir en el disco · Confidencial',
    channel: 'Discos, SSD, USB y tarjetas dañadas o formateadas',
    summary:
      'Si el disco hace ruido, apágalo y no guardes nada en él. Lo clonamos sector a sector para recuperar tus archivos y, si la avería es mecánica, lo enviamos a un laboratorio.',
  },
] as const;

export function HomeTriageCard({ onNavigate, onRequestService }: HomeTriageCardProps) {
  const [selectedSymptom, setSelectedSymptom] = useState<(typeof SYMPTOMS)[number]['id']>(
    SYMPTOMS[0].id
  );

  const activeCase = SYMPTOMS.find((s) => s.id === selectedSymptom) || SYMPTOMS[0];
  const matchedService = SERVICES.find((s) => s.id === activeCase.serviceId) || SERVICES[0];

  return (
    <div className="bg-white text-[#0F172A] rounded-3xl p-5 sm:p-6 shadow-[0_24px_60px_rgba(2,6,23,0.45)]">
      <div className="text-[15px] font-bold text-[#047857]">Diagnóstico rápido</div>
      <h2
        id="soluciones-heading"
        className="mt-1 text-[22px] leading-[1.2] tracking-[-0.02em] font-bold"
      >
        ¿Qué necesitas arreglar?
      </h2>

      <div
        role="group"
        aria-label="Elige el problema"
        className="mt-4 flex flex-wrap gap-2"
      >
        {SYMPTOMS.map((symptom) => {
          const isActive = symptom.id === selectedSymptom;
          return (
            <button
              key={symptom.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setSelectedSymptom(symptom.id)}
              className={`min-h-11 lg:min-h-10 px-3.5 rounded-full text-[15px] font-semibold cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              {symptom.id}
            </button>
          );
        })}
      </div>

      {/* Every case shares one grid cell, so the card keeps the height of the longest one. */}
      <div className="mt-4 grid">
        {SYMPTOMS.map((symptom) => {
          const isActive = symptom.id === selectedSymptom;
          return (
            <div
              key={symptom.id}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 rounded-2xl bg-[#EFF6FF] p-4 sm:p-[18px] ${
                isActive ? '' : 'invisible'
              }`}
            >
              <div className="text-[15px] font-bold text-[#1D4ED8]">{symptom.badge}</div>
              <p className="mt-2 text-[15px] leading-normal">{symptom.summary}</p>
              <div className="mt-2 flex items-start gap-2 text-[15px] leading-snug text-[#334155]">
                <Check
                  className="w-[18px] h-[18px] shrink-0 mt-0.5 text-[#047857]"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
                <span>{symptom.channel}</span>
              </div>
            </div>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {activeCase.id}: {activeCase.badge}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1">
        <button
          type="button"
          onClick={() => onRequestService(matchedService, activeCase.clientType)}
          className={buttonClass({ kind: 'primary', size: 'md' })}
        >
          <span>Pedir ayuda con esto</span>
          <ForwardArrow className="w-[18px] h-[18px]" />
        </button>
        <TextLink route={{ page: 'service', slug: matchedService.id }} onNavigate={onNavigate}>
          Ver el servicio
        </TextLink>
      </div>
    </div>
  );
}
