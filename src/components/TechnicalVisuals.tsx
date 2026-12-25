import { Cpu, Lock, MapPin, Wrench } from 'lucide-react';
import type { ReactNode } from 'react';
import type { BlogArticle, ServiceZone } from '../types/site';

function ChartShell({
  title,
  footer,
  children,
}: {
  title: string;
  footer: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-[#EFF6FF] p-6 sm:p-8 flex flex-col gap-4 text-[15px] text-[#334155]">
      <div className="font-bold text-[#1D4ED8]">{title}</div>
      {children}
      <div className="pt-3.5 border-t-2 border-[#BFDBFE] flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span>{footer[0]}</span>
        <span className="font-bold text-[#047857]">{footer[1]}</span>
      </div>
    </div>
  );
}

function Bar({
  label,
  value,
  barClass,
  strong = false,
}: {
  label: string;
  value: string;
  barClass: string;
  strong?: boolean;
}) {
  return (
    <div>
      <div
        className={`flex justify-between gap-3 ${strong ? 'font-bold text-[#0F172A]' : ''}`}
      >
        <span>{label}</span>
        <span className="tabular-nums">{value}</span>
      </div>
      <div className="mt-1.5 h-3 rounded-md bg-[#DBEAFE]">
        <div className={`h-3 rounded-md ${barClass}`} />
      </div>
    </div>
  );
}

export function TopicSchematic({
  topic,
  slug,
}: {
  topic: BlogArticle['topic'];
  slug?: string;
}) {
  if (slug === 'cuanto-cobra-informatico-a-domicilio') {
    return (
      <ChartShell
        title="Cómo se cierra una visita a domicilio"
        footer={['Presupuesto antes de reparar', 'Sin tarifa única']}
      >
        <Bar label="Contar el fallo por teléfono o WhatsApp" value="Primero" barClass="w-[34%] bg-[#64748B]" />
        <Bar label="Remoto si es software, visita si hay que tocar" value="Después" barClass="w-[67%] bg-[#0EA5E9]" />
        <Bar
          label="Precio del trabajo, dicho antes de cambiar piezas"
          value="Antes de empezar"
          barClass="w-full bg-[#2563EB]"
          strong
        />
      </ChartShell>
    );
  }
  if (topic === 'Hardware') {
    return (
      <ChartShell
        title="Lectura secuencial estimada"
        footer={['Clonación completa sin perder datos', '24–48 h']}
      >
        <Bar label="Disco mecánico (HDD)" value="~120 MB/s" barClass="w-[5%] bg-[#64748B]" />
        <Bar label='SSD SATA 2,5"' value="~540 MB/s" barClass="w-[17%] bg-[#0EA5E9]" />
        <Bar label="SSD NVMe M.2" value="3.200+ MB/s" barClass="w-full bg-[#2563EB]" strong />
      </ChartShell>
    );
  }

  if (slug === 'detectar-phishing-facturas-falsas-pymes') {
    const checks: [string, string, string][] = [
      ['01 · Dirección completa del remitente', 'Mirar', 'text-[#1D4ED8]'],
      ['02 · Mensajes que meten prisa o recargos', 'Desconfiar', 'text-[#0F172A]'],
      ['03 · Destino real del enlace', 'Comprobar', 'text-[#1D4ED8]'],
      ['04 · Cambio de cuenta bancaria', 'Llamar', 'text-[#047857]'],
    ];
    return (
      <ChartShell
        title="Antes de abrir el correo o el adjunto"
        footer={['Cuatro comprobaciones habituales', 'Antes de hacer clic']}
      >
        <ul className="divide-y-2 divide-[#DBEAFE]">
          {checks.map(([label, status, tone]) => (
            <li key={label} className="py-2.5 flex items-center justify-between gap-3">
              <span className="text-[#0F172A]">{label}</span>
              <span className={`font-bold shrink-0 ${tone}`}>{status}</span>
            </li>
          ))}
        </ul>
      </ChartShell>
    );
  }

  if (topic === 'Redes Wi-Fi') {
    return (
      <ChartShell
        title="Wi-Fi en un chalet o una oficina"
        footer={['Puntos de acceso conectados por cable, sin pérdida de señal', '2,4 + 5 GHz']}
      >
        <svg viewBox="0 0 300 112" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="38" width="76" height="36" rx="8" fill="#ffffff" stroke="#2563EB" strokeWidth="2" />
          <text x="46" y="60" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
            Router Fibra
          </text>
          <path
            d="M84 56 L132 56 M132 24 L132 88 M132 24 L172 24 M132 88 L172 88"
            stroke="#047857"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
          <rect x="172" y="8" width="118" height="32" rx="8" fill="#ffffff" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="231" y="28" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="500">
            Planta 1 · AP 5 GHz
          </text>
          <rect x="172" y="72" width="118" height="32" rx="8" fill="#ffffff" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="231" y="92" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="500">
            Despacho · Switch
          </text>
        </svg>
      </ChartShell>
    );
  }

  if (topic === 'Windows') {
    const steps: [string, string, string][] = [
      ['01 · Alimentación, UEFI y salud SMART', 'OK', 'text-[#047857]'],
      ['02 · Reparación WinRE · DISM / sfc', 'Sistema', 'text-[#1D4ED8]'],
      ['03 · Extracción previa de archivos', 'A salvo', 'text-[#047857]'],
    ];
    return (
      <ChartShell
        title="Protocolo de arranque de Windows"
        footer={['Fotos, correo y certificados protegidos', '24–48 h']}
      >
        <ul className="divide-y-2 divide-[#DBEAFE]">
          {steps.map(([label, status, tone]) => (
            <li key={label} className="py-2.5 flex items-center justify-between gap-3">
              <span className="text-[#0F172A]">{label}</span>
              <span className={`font-bold shrink-0 ${tone}`}>{status}</span>
            </li>
          ))}
        </ul>
      </ChartShell>
    );
  }

  if (topic === 'Mantenimiento') {
    return (
      <ChartShell
        title="Rango térmico CPU / GPU bajo carga"
        footer={['Limpieza interna y test de estrés', '24–48 h']}
      >
        <Bar
          label="Con disipador limpio y pasta nueva"
          value="45–68 °C"
          barClass="w-[58%] bg-[#047857]"
          strong
        />
        <Bar
          label="Obstrucción moderada (ruido continuo)"
          value="72–84 °C"
          barClass="w-[78%] bg-[#0EA5E9]"
        />
        <Bar
          label="Pasta seca · bajada de rendimiento o apagados"
          value="> 90 °C"
          barClass="w-[95%] bg-[#64748B]"
        />
      </ChartShell>
    );
  }

  const backupFacts: [string, string, string][] = [
    ['3', 'Copias totales', 'text-[#0F172A]'],
    ['2', 'Soportes distintos', 'text-[#1D4ED8]'],
    ['1', 'En otro lugar', 'text-[#047857]'],
  ];
  return (
    <ChartShell
      title="Copias de seguridad 3-2-1"
      footer={['Prueba de restauración', 'Verificado']}
    >
      <div className="grid grid-cols-3 gap-4">
        {backupFacts.map(([value, label, tone]) => (
          <div key={label}>
            <div className={`font-display text-4xl font-extrabold leading-none ${tone}`}>
              {value}
            </div>
            <div className="mt-1.5">{label}</div>
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

const COMMITMENTS = [
  {
    icon: Lock,
    tone: 'bg-[#EFF6FF] text-[#1D4ED8]',
    title: 'Copiamos tus datos antes de tocar nada',
    detail: 'Clonamos el disco o hacemos una copia temporal de documentos, fotos, correo y certificados.',
  },
  {
    icon: Wrench,
    tone: 'bg-[#ECFDF5] text-[#047857]',
    title: 'Presupuesto cerrado antes de empezar',
    detail: 'Si no compensa reparar el equipo frente a uno nuevo o reacondicionado, te lo decimos.',
  },
  {
    icon: Cpu,
    tone: 'bg-[#E0F2FE] text-[#0369A1]',
    title: 'Lo probamos contigo al entregarlo',
    detail: 'Comprobamos temperatura, estado del disco y conexión de red delante de ti.',
  },
];

export function CommitmentsPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:gap-8">
      {COMMITMENTS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.title}
            className="min-w-0 bg-white rounded-3xl p-6 flex gap-4 lg:flex-col lg:p-7"
          >
            <span
              aria-hidden="true"
              className={`inline-flex items-center justify-center w-12 h-12 rounded-[14px] shrink-0 ${item.tone}`}
            >
              <Icon className="w-6 h-6" strokeWidth={2} />
            </span>
            <div>
              <h3 className="text-lg leading-tight font-bold text-[#0F172A] text-balance">
                {item.title}
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-[#475569]">{item.detail}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ZoneCorridorVisual({ zone }: { zone: ServiceZone }) {
  const isZeroTravel = /gratuito|incluido|0\s*€/i.test(zone.travelNote);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[#1D4ED8]">
          <MapPin className="w-[18px] h-[18px]" strokeWidth={2.2} aria-hidden="true" />
          Ruta desde el taller
        </span>
        <span
          className={`text-[15px] font-bold ${isZeroTravel ? 'text-[#047857]' : 'text-[#1D4ED8]'}`}
        >
          {isZeroTravel ? 'Desplazamiento 0 €' : 'Visita y soporte remoto'}
        </span>
      </div>

      <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[auto_minmax(1.25rem,1fr)_minmax(9.5rem,1.15fr)] sm:items-center sm:gap-3 text-[15px]">
        <div className="self-start px-3 py-2 rounded-xl bg-[#0F172A] text-white font-semibold whitespace-nowrap">
          Galapagar · 28260
        </div>
        <div className="hidden sm:flex relative items-center min-w-0" aria-hidden="true">
          <div className="w-full border-t-[3px] border-dashed border-[#93C5FD]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#059669] shrink-0" />
        </div>
        <div className="px-3 py-2 rounded-xl bg-[#ECFDF5] text-[#065F46] font-bold leading-snug sm:text-right">
          {zone.name}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[15px] text-[#475569]">
        <span>{zone.accessRoute}</span>
        <span className="tabular-nums">{zone.postalCodes}</span>
      </div>
    </div>
  );
}
