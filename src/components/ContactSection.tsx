import { ExternalLink, Headphones, Laptop, Mail, MapPin, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';

export interface ContactIntent {
  label: string;
  message: string;
}

interface ContactSectionProps {
  contactIntent?: ContactIntent | null;
  onClearIntent?: () => void;
  headingAs?: 'h1' | 'h2';
}

export function ContactSection({
  contactIntent,
  onClearIntent,
  headingAs = 'h2',
}: ContactSectionProps) {
  const HeadingTag = headingAs;
  const whatsappUrl = contactIntent
    ? `https://wa.me/34616991741?text=${encodeURIComponent(contactIntent.message)}`
    : BUSINESS_INFO.whatsappHref;

  const mailtoUrl = contactIntent
    ? `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
        `Consulta: ${contactIntent.label}`
      )}&body=${encodeURIComponent(contactIntent.message)}`
    : BUSINESS_INFO.emailHref;

  const googleMapsHref = BUSINESS_INFO.googleMapsUrl;

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="py-16 md:py-20 bg-[#F1F5F9] border-t border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#047857]">
            <Headphones className="w-4 h-4" aria-hidden="true" />
            <span>Atención directa</span>
          </div>
          <HeadingTag
            id="contacto-heading"
            className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight text-[#0F172A]"
          >
            Contacto y soporte remoto en Galapagar y la Sierra
          </HeadingTag>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Llámanos directamente o escríbenos por WhatsApp para concertar reparación, visita a
            domicilio sin coste de desplazamiento local o iniciar una sesión de soporte remoto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Crisp White Contact Card */}
          <div className="lg:col-span-6 p-6 md:p-8 bg-white border border-[#E2E8F0] rounded-2xl flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {contactIntent && (
                <div className="p-4 bg-[#F8FAFC] border border-[#CBD5E1] rounded-xl flex items-start justify-between gap-3">
                  <div className="space-y-1 text-sm">
                    <div className="font-semibold text-[#0F172A]">
                      Consulta seleccionada: {contactIntent.label}
                    </div>
                    <p className="text-[#475569] leading-relaxed">
                      Al pulsar WhatsApp o Correo incluiremos automáticamente este motivo en tu
                      mensaje.
                    </p>
                  </div>
                  {onClearIntent && (
                    <button
                      type="button"
                      onClick={onClearIntent}
                      aria-label="Quitar servicio seleccionado"
                      className="p-1 text-[#64748B] hover:text-[#0F172A] rounded-md transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}

              <div className="space-y-4">
                <div className="text-[15px] font-semibold text-[#0F172A]">
                  Atención directa por teléfono o WhatsApp
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Llamar: +34 {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Escribir por WhatsApp</span>
                  </a>
                </div>
                <p className="text-sm text-[#475569] leading-relaxed">
                  Puedes enviarnos una foto de la pantalla o error por WhatsApp y te orientamos al
                  momento.
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#059669] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[15px] font-semibold text-[#0F172A]">
                      Base operativa (con cita previa)
                    </div>
                    <address className="not-italic mt-1 text-sm text-[#334155] leading-relaxed">
                      {BUSINESS_INFO.address}
                      <br />
                      {BUSINESS_INFO.cityLine}
                    </address>
                    <p className="mt-1 text-xs text-[#475569]">
                      Atención presencial con cita previa o recogida y entrega.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[15px] font-semibold text-[#0F172A]">Otros teléfonos</div>
                    <div className="mt-1 space-y-1 text-sm text-[#334155]">
                      {BUSINESS_INFO.secondaryPhones.map((item) => (
                        <div key={item.display}>
                          {item.label}:{' '}
                          <a
                            href={item.href}
                            className="font-semibold text-[#0F172A] hover:text-[#2563EB] tabular-nums whitespace-nowrap transition-colors"
                          >
                            {item.display}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E2E8F0] flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[15px] font-semibold text-[#0F172A]">Correo electrónico</div>
                  <a
                    href={mailtoUrl}
                    className="mt-1 inline-block text-[15px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <div className="text-sm text-[#475569] mt-0.5">
                    Contacto directo:{' '}
                    <a
                      href={BUSINESS_INFO.directEmailHref}
                      className="hover:text-[#0F172A] hover:underline"
                    >
                      {BUSINESS_INFO.directEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] space-y-2 text-sm text-[#334155] leading-relaxed">
              <p>
                <strong className="text-[#0F172A]">Horario:</strong> {BUSINESS_INFO.hoursSummary}.{' '}
                {BUSINESS_INFO.weekendHoursNote}.
              </p>
              <p>{BUSINESS_INFO.accessNote}</p>
            </div>
          </div>

          {/* Right Column: Clean Dark Slate Remote Support Card + Coverage Map */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="p-6 bg-[#0F172A] text-white border border-[#1E293B] rounded-2xl space-y-4 sierra-topo-dark">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-white">
                <Laptop className="w-5 h-5 text-[#38BDF8] shrink-0" aria-hidden="true" />
                <span>Soporte remoto con {BUSINESS_INFO.remoteToolName}</span>
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Resolvemos incidencias de software, correo, virus o impresoras en remoto mediante
                una sesión temporal y segura con Splashtop SOS.
              </p>
              <ol className="space-y-1.5 text-sm text-[#E2E8F0]">
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#6EE7B7]">1.</span>
                  <span>
                    Llámanos o escríbenos por WhatsApp al{' '}
                    <strong className="font-semibold tabular-nums whitespace-nowrap text-white">
                      {BUSINESS_INFO.phoneDisplay}
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#6EE7B7]">2.</span>
                  <span>
                    Abre <strong>Splashtop SOS</strong> y pásanos el código de sesión de 9 dígitos.
                  </span>
                </li>
              </ol>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  href={BUSINESS_INFO.remoteToolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Abrir Splashtop SOS</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-white/10 border border-white/20 hover:bg-white/15 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                  <span>Pedir sesión por WhatsApp</span>
                </a>
              </div>

              <details className="pt-3 border-t border-white/15 group">
                <summary className="cursor-pointer text-xs font-semibold text-[#CBD5E1] hover:text-white select-none py-1">
                  Cómo conectar en 60 segundos (3 pasos)
                </summary>
                <div className="pt-3 space-y-3 text-xs text-[#CBD5E1]">
                  <ol className="space-y-2 list-decimal list-inside leading-relaxed">
                    <li>
                      Pulsa en <strong className="text-white">Abrir Splashtop SOS</strong> para
                      descargar la utilidad temporal para Windows o Mac.
                    </li>
                    <li>
                      Ejecuta el archivo descargado (no instala programas permanentes ni modifica tu
                      sistema).
                    </li>
                    <li>
                      Indícanos el <strong className="text-[#6EE7B7]">código de 9 dígitos</strong>{' '}
                      por teléfono o WhatsApp para iniciar la asistencia delante de ti.
                    </li>
                  </ol>
                  <a
                    href="https://wa.me/34616991741?text=Hola%20ID%20Sierra%2C%20ya%20tengo%20el%20c%C3%B3digo%20de%209%20d%C3%ADgitos%20de%20Splashtop%20SOS%3A%20"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#047857] hover:bg-[#065F46] text-white font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ya tengo el código de 9 dígitos</span>
                  </a>
                </div>
              </details>
            </div>

            <div className="border border-[#E2E8F0] rounded-2xl overflow-hidden bg-[#F8FAFC] flex-1 flex flex-col justify-between">
              <svg
                viewBox="0 0 460 230"
                className="w-full h-auto block"
                role="img"
                aria-label="Mapa topográfico esquemático de la zona de cobertura de ID Sierra en la Sierra Norte y Sierra Noroeste de Madrid"
              >
                <rect width="460" height="230" fill="#F8FAFC" />
                {/* Sierra de Guadarrama mountain ridge silhouette */}
                <path
                  d="M0 54 L66 20 L130 40 L205 14 L278 38 L360 16 L460 44 L460 0 L0 0 Z"
                  fill="#E2E8F0"
                />
                <path
                  d="M0 54 L66 20 L130 40 L205 14 L278 38 L360 16 L460 44"
                  fill="none"
                  stroke="#059669"
                  strokeOpacity="0.32"
                  strokeWidth="1.5"
                />

                {/* Primary road corridors: A-6, M-607, A-1 */}
                <path
                  d="M42 54 C118 106 184 156 254 220"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M42 54 C118 106 184 156 254 220"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <path
                  d="M276 220 L282 118 L276 46"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M276 220 L282 118 L276 46"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <path
                  d="M366 220 C374 148 380 90 384 22"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                <path
                  d="M366 220 C374 148 380 90 384 22"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <path d="M98 118 L282 104 L378 86" fill="none" stroke="#FFFFFF" strokeWidth="2.4" />

                {/* Highway route shields */}
                <g
                  fill="#FFFFFF"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                  textAnchor="middle"
                >
                  <rect x="166" y="136" width="26" height="14" rx="3.5" fill="#2563EB" />
                  <text x="179" y="146">A-6</text>
                  <rect x="264" y="140" width="34" height="14" rx="3.5" fill="#334155" />
                  <text x="281" y="150">M-607</text>
                  <rect x="357" y="130" width="26" height="14" rx="3.5" fill="#334155" />
                  <text x="370" y="140">A-1</text>
                </g>

                {/* Municipality markers & non-overlapping labels */}
                <g fill="#0F172A" fontSize="10" fontWeight="500" fontFamily="DM Sans, sans-serif">
                  <circle cx="383" cy="34" r="3.5" fill="#2563EB" />
                  <text x="391" y="38">Buitrago</text>

                  <circle cx="280" cy="64" r="3.5" fill="#2563EB" />
                  <text x="289" y="68">Soto del Real</text>

                  <circle cx="376" cy="84" r="3.5" fill="#2563EB" />
                  <text x="385" y="88">El Molar</text>

                  <circle cx="282" cy="110" r="3.5" fill="#2563EB" />
                  <text x="291" y="114">Colmenar Viejo</text>

                  <circle cx="278" cy="186" r="3.5" fill="#2563EB" />
                  <text x="287" y="190">Tres Cantos</text>

                  <circle cx="82" cy="70" r="3.5" fill="#2563EB" />
                  <text x="24" y="64">Guadarrama</text>

                  <circle cx="122" cy="94" r="3.5" fill="#2563EB" />
                  <text x="131" y="96">Villalba</text>

                  <circle cx="46" cy="114" r="3.5" fill="#2563EB" />
                  <text x="14" y="106">El Escorial</text>

                  <circle cx="164" cy="118" r="3.5" fill="#2563EB" />
                  <text x="172" y="120">Torrelodones</text>

                  <circle cx="212" cy="192" r="3.5" fill="#2563EB" />
                  <text x="180" y="210">Las Rozas</text>
                </g>

                {/* Base Galapagar badge well separated from Las Rozas */}
                <circle cx="96" cy="134" r="22" fill="#059669" opacity="0.16" />
                <circle cx="96" cy="134" r="6" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="20" y="156" width="126" height="24" rx="6" fill="#0F172A" />
                <text
                  x="83"
                  y="172"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                  textAnchor="middle"
                >
                  Base · Galapagar
                </text>
              </svg>
              <div className="px-4 py-3 bg-white border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-sm text-[#475569]">
                <span>Base Galapagar · Calle Ónice, 24</span>
                <a
                  href={googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline underline-offset-4"
                >
                  <span>Abrir en Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
