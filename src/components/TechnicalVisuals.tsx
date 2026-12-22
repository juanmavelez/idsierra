import {
  CheckCircle2,
  Cpu,
  HardDrive,
  Lock,
  MapPin,
  Network,
  ShieldCheck,
  Terminal,
  Thermometer,
  Wrench,
} from 'lucide-react';
import type { BlogArticle, ServiceItem, ServiceZone } from '../types/site';

/**
 * Clean, photo-free technical schematics using Blue, Emerald Green, Slate, and White.
 */
export function TopicSchematic({ topic }: { topic: BlogArticle['topic'] }) {
  if (topic === 'Hardware') {
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 sierra-topo-dark">
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
            <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Lectura secuencial estimada</span>
          </span>
          <span>MB/s</span>
        </div>
        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between text-[#CBD5E1]">
              <span>Disco mecánico (HDD)</span>
              <span className="font-mono tabular-nums">~120 MB/s</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[8%] rounded-full bg-[#64748B]" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[#CBD5E1]">
              <span>SSD SATA 2,5"</span>
              <span className="font-mono tabular-nums">~540 MB/s</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[26%] rounded-full bg-[#38BDF8]" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-white">
              <span>SSD NVMe M.2</span>
              <span className="font-mono tabular-nums text-[#6EE7B7]">3.200+ MB/s</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[94%] rounded-full bg-[#10B981]" />
            </div>
          </div>
        </div>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CBD5E1]">
          <span>Clonación completa sin perder datos</span>
          <span className="font-mono text-[#6EE7B7]">24–48 h</span>
        </div>
      </div>
    );
  }

  if (topic === 'Redes Wi-Fi') {
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 sierra-topo-dark">
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
            <Network className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Topología chalet / oficina</span>
          </span>
          <span>Cat6 Gigabit</span>
        </div>
        <svg viewBox="0 0 300 112" className="w-full h-auto" aria-hidden="true">
          <rect x="8" y="38" width="76" height="36" rx="6" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.5" />
          <text x="46" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600">Router Fibra</text>
          <path d="M84 56 L132 56 M132 24 L132 88 M132 24 L172 24 M132 88 L172 88" stroke="#10B981" strokeWidth="2.2" fill="none" />
          <rect x="172" y="8" width="118" height="32" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
          <text x="231" y="28" textAnchor="middle" fill="#E2E8F0" fontSize="11">Planta 1 · AP 5 GHz</text>
          <rect x="172" y="72" width="118" height="32" rx="6" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
          <text x="231" y="92" textAnchor="middle" fill="#E2E8F0" fontSize="11">Despacho · Switch</text>
        </svg>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CBD5E1]">
          <span>Retorno cableado sin pérdida de señal</span>
          <span className="font-mono text-[#38BDF8]">2,4 + 5 GHz</span>
        </div>
      </div>
    );
  }

  if (topic === 'Windows') {
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 sierra-topo-dark">
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
            <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Protocolo de arranque Windows</span>
          </span>
          <span>Sin formatear</span>
        </div>
        <div className="space-y-2.5 text-xs">
          <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-between gap-2">
            <span className="text-[#E2E8F0]">01 · Alimentación, UEFI y salud SMART</span>
            <span className="font-mono text-[#6EE7B7] shrink-0">OK</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-between gap-2">
            <span className="text-[#E2E8F0]">02 · Reparación WinRE · DISM / sfc</span>
            <span className="font-mono text-[#38BDF8] shrink-0">Sistema</span>
          </div>
          <div className="p-2.5 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-between gap-2">
            <span className="text-[#E2E8F0]">03 · Extracción previa de archivos</span>
            <span className="font-mono text-[#6EE7B7] shrink-0">A salvo</span>
          </div>
        </div>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CBD5E1]">
          <span>Fotos, correo y certificados protegidos</span>
          <span className="font-mono text-[#6EE7B7]">24–48 h</span>
        </div>
      </div>
    );
  }

  if (topic === 'Mantenimiento') {
    return (
      <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 sierra-topo-dark">
        <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
            <Thermometer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Rango térmico CPU / GPU bajo carga</span>
          </span>
          <span>°C</span>
        </div>
        <div className="space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between font-semibold text-white">
              <span>Con disipador limpio y pasta nueva</span>
              <span className="font-mono tabular-nums text-[#6EE7B7]">45–68 °C</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[58%] rounded-full bg-[#10B981]" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[#CBD5E1]">
              <span>Obstrucción moderada (ruido continuo)</span>
              <span className="font-mono tabular-nums text-[#38BDF8]">72–84 °C</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[78%] rounded-full bg-[#38BDF8]" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[#CBD5E1]">
              <span>Pasta seca · throttling o apagados</span>
              <span className="font-mono tabular-nums text-[#94A3B8]">&gt; 90 °C</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-[95%] rounded-full bg-[#64748B]" />
            </div>
          </div>
        </div>
        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CBD5E1]">
          <span>Limpieza interna y test de estrés</span>
          <span className="font-mono text-[#6EE7B7]">24–48 h</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#0F172A] text-white p-5 sm:p-6 flex flex-col justify-between gap-4 sierra-topo-dark">
      <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5 text-[#6EE7B7]">
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Estrategia Backup 3-2-1</span>
        </span>
        <span>Anti-ransomware</span>
      </div>
      <div className="grid grid-cols-3 gap-2.5 text-center text-xs">
        <div className="p-3 rounded-lg bg-white/[0.06] border border-white/15">
          <div className="font-mono text-lg font-bold text-white">3</div>
          <div className="text-[#CBD5E1] mt-0.5">Copias totales</div>
        </div>
        <div className="p-3 rounded-lg bg-white/[0.06] border border-white/15">
          <div className="font-mono text-lg font-bold text-[#38BDF8]">2</div>
          <div className="text-[#CBD5E1] mt-0.5">Soportes distintos</div>
        </div>
        <div className="p-3 rounded-lg bg-white/[0.06] border border-white/15">
          <div className="font-mono text-lg font-bold text-[#6EE7B7]">1</div>
          <div className="text-[#CBD5E1] mt-0.5">Fuera de sede</div>
        </div>
      </div>
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#CBD5E1]">
        <span>Pruebas reales de restauración</span>
        <span className="font-mono text-[#6EE7B7]">Verificado</span>
      </div>
    </div>
  );
}

/**
 * Workshop protocol blueprint replacing personal/facility photography.
 */
export function WorkshopProtocolCard() {
  const pillars = [
    {
      icon: Lock,
      title: 'Respaldo previo antes de abrir o reinstalar',
      detail: 'Clonado o copia temporal de documentos, fotos, correo y certificados digitales.',
      tag: 'Privacidad',
    },
    {
      icon: Wrench,
      title: 'Presupuesto cerrado y criterio honesto',
      detail: 'Si el equipo no compensa repararse frente a uno nuevo o reacondicionado, te lo decimos.',
      tag: 'Sin sorpresas',
    },
    {
      icon: Cpu,
      title: 'Pruebas térmicas y de estabilidad bajo carga',
      detail: 'Verificamos temperaturas, salud SMART de disco y red delante de ti al entregar.',
      tag: 'Garantía',
    },
  ];

  return (
    <div className="bg-[#0F172A] text-white rounded-2xl border border-[#1E293B] p-6 md:p-8 flex flex-col justify-between gap-6 sierra-topo-dark">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/15">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6EE7B7]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>Protocolo de intervención · Galapagar</span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-[#CBD5E1] border border-white/15">
          Calle Ónice, 24
        </span>
      </div>

      <div className="space-y-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title}
              className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex items-start gap-3.5"
            >
              <span className="p-2 rounded-lg bg-[#2563EB]/25 border border-[#3B82F6]/30 text-[#60A5FA] shrink-0">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-white">{pillar.title}</h3>
                  <span className="text-xs font-mono text-[#6EE7B7]">{pillar.tag}</span>
                </div>
                <p className="mt-1 text-sm text-[#CBD5E1] leading-relaxed">{pillar.detail}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 text-xs text-[#CBD5E1]">
        <span>Atención presencial local (0 € desplazamiento) y soporte remoto Splashtop SOS</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[#6EE7B7]">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>+20 años</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Technical process blueprint card for individual `/servicios/:slug` pages.
 */
export function ServiceScopeCard({ service }: { service: ServiceItem }) {
  const steps = [
    { label: '01 · Toma de contacto', value: 'Teléfono, WhatsApp o sesión remota SOS' },
    { label: '02 · Diagnóstico', value: service.priceNote },
    { label: '03 · Plazo y entrega', value: `${service.turnaround} · ${service.warranty}` },
  ];

  return (
    <div className="rounded-2xl bg-[#0F172A] text-white border border-[#1E293B] p-6 space-y-4 sierra-topo-dark">
      <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#6EE7B7]">
        <span>HOJA DE SERVICIO · {service.number.replace('.', '')}</span>
        <span className="text-[#CBD5E1]">{service.category}</span>
      </div>
      <div className="space-y-2.5">
        {steps.map((step) => (
          <div
            key={step.label}
            className="p-3 rounded-lg bg-white/[0.05] border border-white/10 space-y-0.5"
          >
            <div className="text-xs font-mono text-[#38BDF8]">{step.label}</div>
            <div className="text-sm text-white font-medium">{step.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Compact route vector diagram linking the Galapagar base to a specific zone page.
 */
export function ZoneCorridorVisual({ zone }: { zone: ServiceZone }) {
  const isZeroTravel = /gratuito|incluido|0\s*€/i.test(zone.travelNote);

  return (
    <div className="rounded-xl bg-white/[0.06] border border-white/12 p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider text-[#94A3B8]">
        <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
          <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ruta operativa</span>
        </span>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold normal-case tracking-normal ${
            isZeroTravel
              ? 'bg-[#10B981]/20 text-[#6EE7B7] border border-[#10B981]/35'
              : 'bg-[#2563EB]/25 text-[#93C5FD] border border-[#3B82F6]/35'
          }`}
        >
          {isZeroTravel ? 'Desplazamiento 0 €' : 'Visita + Remoto SOS'}
        </span>
      </div>

      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-2.5 text-xs">
        <div className="px-2.5 py-1.5 rounded-lg bg-[#0F172A] border border-[#38BDF8]/40 text-white font-medium whitespace-nowrap">
          Galapagar · 28260
        </div>
        <div className="relative flex items-center" aria-hidden="true">
          <div className="w-full border-t-2 border-dashed border-[#38BDF8]/55" />
          <span className="w-2 h-2 rounded-full bg-[#10B981] ring-4 ring-[#10B981]/20 shrink-0" />
        </div>
        <div className="px-2.5 py-1.5 rounded-lg bg-[#0F172A] border border-[#10B981]/45 text-[#6EE7B7] font-semibold truncate max-w-[140px]">
          {zone.name}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1] pt-1 border-t border-white/10">
        <span>{zone.accessRoute}</span>
        <span className="font-mono text-[#94A3B8]">{zone.postalCodes}</span>
      </div>
    </div>
  );
}
