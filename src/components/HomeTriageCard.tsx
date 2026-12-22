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
    channel: 'Taller en Galapagar o recogida sin coste local',
    summary:
      'Clonamos tu disco actual a un SSD NVMe y ampliamos RAM conservando tus documentos, fotos, correo y certificados digitales sin reinstalar desde cero.',
  },
  {
    id: 'No enciende',
    serviceId: 'reparacion-mantenimiento',
    clientType: 'Particular' as const,
    badge: '24 – 72 h · Diagnóstico en banco',
    channel: 'Revisión de placa, fuente o fallo tras actualización',
    summary:
      'Diagnosticamos alimentación, memoria y arranque antes de sustituir piezas. Si no compensa reparar frente a un equipo nuevo o reacondicionado, te lo indicamos.',
  },
  {
    id: 'Wi-Fi débil',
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
        ¿Qué problema quieres resolver hoy?
      </h2>

      <div
        role="group"
        aria-label="Seleccionar síntoma o necesidad informática"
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
          <span>Consultar este caso</span>
          <ForwardArrow className="w-[18px] h-[18px]" />
        </button>
        <TextLink route={{ page: 'service', slug: matchedService.id }} onNavigate={onNavigate}>
          Ver detalles del servicio
        </TextLink>
      </div>
    </div>
  );
}
