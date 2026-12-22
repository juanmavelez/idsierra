import { useId, useState } from 'react';
import { ArrowRight, Building2, Check, MessageCircle, ShieldCheck } from 'lucide-react';
import type { ContactIntent } from './ContactSection';

interface BusinessPlanEstimatorProps {
  onRequestPlan: (intent: ContactIntent) => void;
}

type SeatTierId = 'small' | 'medium' | 'large';

const SEAT_TIERS: {
  id: SeatTierId;
  label: string;
  sublabel: string;
  remoteSla: string;
  onsiteCadence: string;
}[] = [
  {
    id: 'small',
    label: '1 – 4 puestos',
    sublabel: 'Despachos, clínicas pequeñas y autónomos',
    remoteSla: 'Remoto < 2 h laborables',
    onsiteCadence: 'Visitas in situ bajo demanda sin cargo en zona núcleo',
  },
  {
    id: 'medium',
    label: '5 – 12 puestos',
    sublabel: 'Pymes y oficinas con operativa compartida',
    remoteSla: 'Remoto prioritario < 1 h',
    onsiteCadence: 'Revisión preventiva mensual programada en oficina',
  },
  {
    id: 'large',
    label: '13 – 25+ puestos',
    sublabel: 'Empresas con varias áreas o sedes en la Sierra',
    remoteSla: 'Canal directo prioritario < 45 min',
    onsiteCadence: 'Mantenimiento quincenal + inventario y renovación planificada',
  },
];

export function BusinessPlanEstimator({ onRequestPlan }: BusinessPlanEstimatorProps) {
  const baseId = useId();
  const [tierId, setTierId] = useState<SeatTierId>('medium');
  const [includeNasBackup, setIncludeNasBackup] = useState(true);
  const [includeWeekend, setIncludeWeekend] = useState(false);
  const [includeNetworkVpn, setIncludeNetworkVpn] = useState(false);

  const activeTier = SEAT_TIERS.find((tier) => tier.id === tierId) ?? SEAT_TIERS[1];

  const planTitle =
    tierId === 'small'
      ? 'Iguala Esencial Autónoma'
      : tierId === 'medium'
        ? 'Iguala Operativa Pyme'
        : 'Iguala Infraestructura Crítica';

  const selectedAddons = [
    includeNasBackup && 'Servidor / NAS + Copia 3-2-1 verificada',
    includeWeekend && 'Cobertura extendida 7 días',
    includeNetworkVpn && 'Wi-Fi profesional + VPN teletrabajo',
  ].filter((item): item is string => Boolean(item));

  const deliverables = [
    activeTier.remoteSla,
    activeTier.onsiteCadence,
    includeNasBackup
      ? 'Supervisión mensual de copias 3-2-1 y prueba real de restauración'
      : 'Asesoramiento de copias locales y continuidad por puesto',
    includeNetworkVpn
      ? 'Gestión de router profesional, firewall, VLAN invitados y VPN'
      : 'Revisión básica de conectividad y puesto de red',
    includeWeekend
      ? 'Atención urgente 7 días por teléfono y WhatsApp para operativa de fin de semana'
      : 'Horario base L–V 08:30–20:30 con urgencias por WhatsApp',
  ];

  const customMessage = [
    `Hola ID Sierra, queremos valorar una iguala IT para empresa (${planTitle}).`,
    `• Tamaño: ${activeTier.label}`,
    selectedAddons.length > 0
      ? `• Alcance adicional: ${selectedAddons.join('; ')}`
      : '• Alcance adicional: mantenimiento base de puestos y software',
    '¿Podemos revisar el parque de equipos para darnos presupuesto cerrado?',
  ].join('\n');

  const whatsappUrl = `https://wa.me/34616991741?text=${encodeURIComponent(customMessage)}`;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 shadow-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#047857]">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>Configurador orientativo de iguala IT</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0F172A]">
              Calcula el alcance de soporte para tu empresa
            </h2>
            <p className="mt-1.5 text-[15px] text-[#475569] leading-relaxed">
              Selecciona el tamaño de tu equipo y las capas críticas de infraestructura para
              recibir una propuesta transparente sin servicios innecesarios.
            </p>
          </div>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#0F172A]">
              1. Número de puestos de trabajo (PC / portátiles)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              {SEAT_TIERS.map((tier) => {
                const inputId = `${baseId}-tier-${tier.id}`;
                const selected = tierId === tier.id;
                return (
                  <label
                    key={tier.id}
                    htmlFor={inputId}
                    className={`min-h-[76px] p-3.5 rounded-xl border cursor-pointer transition-colors flex flex-col justify-between gap-1 ${
                      selected
                        ? 'bg-[#EFF6FF] border-[#2563EB] text-[#0F172A]'
                        : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155] hover:border-[#2563EB]'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0F172A]">{tier.label}</span>
                      <input
                        id={inputId}
                        type="radio"
                        name={`${baseId}-seat-tier`}
                        value={tier.id}
                        checked={selected}
                        onChange={() => setTierId(tier.id)}
                        className="accent-[#2563EB] w-4 h-4 shrink-0 cursor-pointer"
                      />
                    </span>
                    <span className="text-xs text-[#475569] leading-snug">{tier.sublabel}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#0F172A]">
              2. Infraestructura y horario operativo
            </legend>
            <div className="space-y-2 pt-1">
              <label
                htmlFor={`${baseId}-nas`}
                className="min-h-[48px] p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] transition-colors flex items-center gap-3 cursor-pointer"
              >
                <input
                  id={`${baseId}-nas`}
                  type="checkbox"
                  checked={includeNasBackup}
                  onChange={(e) => setIncludeNasBackup(e.target.checked)}
                  className="accent-[#059669] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-[#0F172A] font-medium">
                  Servidor local / NAS y copia 3-2-1 antiransomware verificada
                </span>
              </label>

              <label
                htmlFor={`${baseId}-net`}
                className="min-h-[48px] p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] transition-colors flex items-center gap-3 cursor-pointer"
              >
                <input
                  id={`${baseId}-net`}
                  type="checkbox"
                  checked={includeNetworkVpn}
                  onChange={(e) => setIncludeNetworkVpn(e.target.checked)}
                  className="accent-[#059669] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-[#0F172A] font-medium">
                  Gestión de red Wi-Fi corporativa, VLAN invitados y VPN teletrabajo
                </span>
              </label>

              <label
                htmlFor={`${baseId}-weekend`}
                className="min-h-[48px] p-3.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#2563EB] transition-colors flex items-center gap-3 cursor-pointer"
              >
                <input
                  id={`${baseId}-weekend`}
                  type="checkbox"
                  checked={includeWeekend}
                  onChange={(e) => setIncludeWeekend(e.target.checked)}
                  className="accent-[#059669] w-4 h-4 shrink-0 cursor-pointer"
                />
                <span className="text-sm text-[#0F172A] font-medium">
                  Disponibilidad extendida 7 días (comercios, clínicas y hostelería)
                </span>
              </label>
            </div>
          </fieldset>
        </div>

        {/* Live SLA Scope Summary Card */}
        <div className="lg:col-span-5 bg-[#0F172A] text-white border border-[#1E293B] rounded-2xl p-6 space-y-5 sierra-topo-dark">
          <div role="status" aria-live="polite" className="space-y-1 pb-4 border-b border-white/15">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#6EE7B7]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>ALCANCE RECOMENDADO</span>
            </div>
            <h3 className="text-xl font-bold text-white">{planTitle}</h3>
            <p className="text-xs text-[#CBD5E1]">
              {activeTier.label} · Presupuesto mensual cerrado tras breve inventario inicial
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-[#E2E8F0]">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#6EE7B7] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 space-y-2.5">
            <button
              type="button"
              onClick={() =>
                onRequestPlan({
                  label: `${planTitle} (${activeTier.label})`,
                  message: customMessage,
                })
              }
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors cursor-pointer"
            >
              <span>Solicitar propuesta con esta configuración</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/10 border border-white/20 hover:bg-white/15 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
              <span>Enviar resumen por WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
