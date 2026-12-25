import { useId, useState } from 'react';
import { Check } from 'lucide-react';
import { buttonClass, ForwardArrow, WhatsAppButton } from './Button';
import type { ContactIntent } from './ContactSection';
import { SectionHeader } from './SectionHeader';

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
    remoteSla: 'Te atendemos en remoto en menos de 2 h laborables',
    onsiteCadence: 'Vamos a tu oficina cuando lo necesites, sin cargo por desplazamiento',
  },
  {
    id: 'medium',
    label: '5 – 12 puestos',
    sublabel: 'Pymes y oficinas que comparten red y archivos',
    remoteSla: 'Soporte remoto prioritario en menos de 1 h',
    onsiteCadence: 'Revisión preventiva cada mes en tu oficina',
  },
  {
    id: 'large',
    label: '13 – 25+ puestos',
    sublabel: 'Empresas con varios departamentos o sedes en la Sierra',
    remoteSla: 'Línea directa prioritaria: respuesta en menos de 45 min',
    onsiteCadence: 'Mantenimiento cada 15 días, inventario y renovación de equipos planificada',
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
      ? 'Plan Básico'
      : tierId === 'medium'
        ? 'Plan Oficina'
        : 'Plan Completo';

  const selectedAddons = [
    includeNasBackup && 'Servidor o NAS con copia de seguridad 3-2-1 verificada',
    includeWeekend && 'Cobertura los 7 días',
    includeNetworkVpn && 'Wi-Fi profesional y VPN para teletrabajo',
  ].filter((item): item is string => Boolean(item));

  const deliverables = [
    activeTier.remoteSla,
    activeTier.onsiteCadence,
    includeNasBackup
      ? 'Revisamos cada mes las copias 3-2-1 y probamos que se pueden restaurar'
      : 'Te aconsejamos sobre las copias locales de cada puesto',
    includeNetworkVpn
      ? 'Gestionamos el router profesional, el firewall, la red de invitados y la VPN'
      : 'Revisión básica de la conexión y de la red de cada puesto',
    includeWeekend
      ? 'Urgencias prioritarias los 7 días por teléfono y WhatsApp, para negocios que abren en fin de semana'
      : 'Horario habitual de lunes a domingo, 08:30 – 20:30, y WhatsApp fuera de horario',
  ];

  const customMessage = [
    `Hola, Informática de la Sierra. Queremos un plan de mantenimiento informático para nuestra empresa (${planTitle}).`,
    `• Tamaño: ${activeTier.label}`,
    selectedAddons.length > 0
      ? `• También necesitamos: ${selectedAddons.join('; ')}`
      : '• Solo el mantenimiento básico de los puestos y los programas',
    '¿Podéis revisar nuestros equipos y darnos un presupuesto cerrado?',
  ].join('\n');

  const whatsappUrl = `https://wa.me/34616991741?text=${encodeURIComponent(customMessage)}`;

  return (
    <div>
      <SectionHeader
        className="mb-10"
        label="Plan de mantenimiento · cálculo orientativo"
        title="Mira qué plan encaja con tu empresa"
        lead="Dinos cuántos puestos tienes y qué necesitas cubrir. Te mandamos una propuesta clara, sin servicios que no vayas a usar."
      />

      <div className="flex flex-wrap items-start gap-x-10 gap-y-8">
        <div className="flex-[1.3_1_420px] min-w-0 space-y-8">
          <fieldset className="space-y-3">
            <legend className="text-[17px] font-bold text-[#0F172A]">
              1. Puestos de trabajo (ordenadores y portátiles)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {SEAT_TIERS.map((tier) => {
                const inputId = `${baseId}-tier-${tier.id}`;
                const selected = tierId === tier.id;
                return (
                  <label
                    key={tier.id}
                    htmlFor={inputId}
                    className={`min-h-[88px] p-4 rounded-2xl cursor-pointer transition-colors flex flex-col justify-between gap-1.5 ${
                      selected
                        ? 'bg-[#0F172A] text-white'
                        : 'bg-white text-[#0F172A] hover:bg-[#E2E8F0]'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-base font-bold">{tier.label}</span>
                      <input
                        id={inputId}
                        type="radio"
                        name={`${baseId}-seat-tier`}
                        value={tier.id}
                        checked={selected}
                        onChange={() => setTierId(tier.id)}
                        className={`w-5 h-5 shrink-0 cursor-pointer ${
                          selected ? 'accent-[#7DD3FC]' : 'accent-[#2563EB]'
                        }`}
                      />
                    </span>
                    <span
                      className={`text-[15px] leading-snug ${
                        selected ? 'text-[#CBD5E1]' : 'text-[#475569]'
                      }`}
                    >
                      {tier.sublabel}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-[17px] font-bold text-[#0F172A]">
              2. Qué quieres cubrir
            </legend>
            <div className="space-y-2.5 pt-1">
              {[
                {
                  id: `${baseId}-nas`,
                  checked: includeNasBackup,
                  set: setIncludeNasBackup,
                  text: 'Servidor o NAS y copia de seguridad 3-2-1 verificada contra ransomware',
                },
                {
                  id: `${baseId}-net`,
                  checked: includeNetworkVpn,
                  set: setIncludeNetworkVpn,
                  text: 'Wi-Fi de la oficina, red de invitados y VPN para teletrabajar',
                },
                {
                  id: `${baseId}-weekend`,
                  checked: includeWeekend,
                  set: setIncludeWeekend,
                  text: 'Atención los 7 días (comercios, clínicas y hostelería)',
                },
              ].map((option) => (
                <label
                  key={option.id}
                  htmlFor={option.id}
                  className={`min-h-14 px-4 py-3 rounded-2xl transition-colors flex items-center gap-3.5 cursor-pointer ${
                    option.checked ? 'bg-[#DBEAFE]' : 'bg-white hover:bg-[#E2E8F0]'
                  }`}
                >
                  <input
                    id={option.id}
                    type="checkbox"
                    checked={option.checked}
                    onChange={(e) => option.set(e.target.checked)}
                    className="accent-[#047857] w-5 h-5 shrink-0 cursor-pointer"
                  />
                  <span className="text-base font-semibold text-[#0F172A]">{option.text}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex-[1_1_360px] min-w-0 bg-white rounded-[28px] p-7 sm:p-8 shadow-[0_18px_40px_rgba(30,64,175,0.14)]">
          <div
            role="status"
            aria-live="polite"
            className="pb-5 border-b-2 border-[#E2E8F0] space-y-1"
          >
            <div className="text-[15px] font-bold text-[#1D4ED8]">Plan recomendado</div>
            <h3 className="text-2xl leading-tight tracking-[-0.015em] font-extrabold text-[#0F172A]">
              {planTitle}
            </h3>
            <p className="text-[15px] text-[#475569]">
              {activeTier.label} · Cuota mensual cerrada tras una revisión inicial de tus equipos
            </p>
          </div>

          <ul className="mt-5 space-y-3 text-base leading-snug text-[#0F172A]">
            {deliverables.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <Check
                  className="w-5 h-5 text-[#047857] mt-0.5 shrink-0"
                  strokeWidth={2.6}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3.5">
            <button
              type="button"
              onClick={() =>
                onRequestPlan({
                  label: `${planTitle} (${activeTier.label})`,
                  message: customMessage,
                })
              }
              className={`w-full ${buttonClass({ kind: 'primary', size: 'lg' })}`}
            >
              <span>Pedir propuesta de este plan</span>
              <ForwardArrow />
            </button>
            <WhatsAppButton href={whatsappUrl} className="w-full">
              Enviar resumen por WhatsApp
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </div>
  );
}
