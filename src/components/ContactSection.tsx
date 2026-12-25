import { ChevronDown, Mail, MapPin, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { buttonClass, WhatsAppButton } from './Button';
import { GoogleReviewsStrip } from './ReviewsSection';

export interface ContactIntent {
  label: string;
  message: string;
}

interface ContactSectionProps {
  contactIntent?: ContactIntent | null;
  onClearIntent?: () => void;
}

const STEP_TONES = ['bg-[#2563EB]', 'bg-[#047857]'];

export function ContactSection({ contactIntent, onClearIntent }: ContactSectionProps) {
  const whatsappUrl = contactIntent
    ? `https://wa.me/34616991741?text=${encodeURIComponent(contactIntent.message)}`
    : BUSINESS_INFO.whatsappHref;

  const mailtoUrl = contactIntent
    ? `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
        `Consulta: ${contactIntent.label}`
      )}&body=${encodeURIComponent(contactIntent.message)}`
    : BUSINESS_INFO.emailHref;

  const remoteSteps = [
    <>
      Llámanos o escríbenos por WhatsApp al{' '}
      <strong className="font-bold tabular-nums whitespace-nowrap text-[#0F172A]">
        {BUSINESS_INFO.phoneDisplay}
      </strong>
      .
    </>,
    <>
      Abre <strong className="font-bold text-[#0F172A]">Splashtop SOS</strong> y pásanos el código
      de sesión de 9 dígitos.
    </>,
  ];

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="py-10 md:py-16 bg-white"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        {contactIntent && (
          <div className="mb-8 p-5 bg-[#DBEAFE] rounded-[20px] flex items-start justify-between gap-3">
            <div className="space-y-1 text-[15px]">
              <div className="font-bold text-[#0F172A]">
                Consulta seleccionada: {contactIntent.label}
              </div>
              <p className="text-[#334155] leading-relaxed">
                Al pulsar WhatsApp o el correo, tu mensaje ya llevará este motivo.
              </p>
            </div>
            {onClearIntent && (
              <button
                type="button"
                onClick={onClearIntent}
                aria-label="Quitar servicio seleccionado"
                className="inline-flex items-center justify-center w-11 h-11 -m-2 text-[#334155] hover:text-[#0F172A] rounded-full transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <GoogleReviewsStrip />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-6 p-6 md:p-9 bg-[#F1F5F9] rounded-[28px] flex flex-col justify-between gap-7">
            <div className="space-y-7">
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                  Llámanos o escríbenos por WhatsApp
                </h2>
                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className={`${buttonClass({ kind: 'primary', size: 'lg' })} w-full sm:w-auto tabular-nums whitespace-nowrap`}
                  >
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    <span>Llamar: +34 {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <WhatsAppButton href={whatsappUrl} className="w-full sm:w-auto">
                    Escribir por WhatsApp
                  </WhatsAppButton>
                </div>
                <p className="text-base text-[#334155] leading-relaxed">
                  Mándanos una foto de la pantalla o del error y te orientamos al momento.
                </p>
              </div>

              <div className="pt-6 border-t-2 border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#047857] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-base font-bold text-[#0F172A]">
                      Recogida y entrega
                    </div>
                    <p className="mt-1 text-base text-[#334155] leading-relaxed">
                      Si hace falta, recogemos el equipo en tu casa u oficina y te lo devolvemos
                      allí.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-base font-bold text-[#0F172A]">Otro teléfono</div>
                    <div className="mt-1 space-y-1 text-base text-[#334155]">
                      {BUSINESS_INFO.secondaryPhones.map((item) => (
                        <div key={item.display}>
                          {item.label}:{' '}
                          <a
                            href={item.href}
                            className="font-bold text-[#0F172A] hover:text-[#1D4ED8] tabular-nums whitespace-nowrap transition-colors"
                          >
                            {item.display}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t-2 border-[#E2E8F0] flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#2563EB] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-base font-bold text-[#0F172A]">Correo electrónico</div>
                  <a
                    href={mailtoUrl}
                    className="mt-1 inline-block text-base font-bold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <div className="text-[15px] text-[#475569] mt-1">
                    Contacto directo:{' '}
                    <a
                      href={BUSINESS_INFO.directEmailHref}
                      className="underline underline-offset-4 hover:text-[#0F172A]"
                    >
                      {BUSINESS_INFO.directEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t-2 border-[#E2E8F0] space-y-2 text-base text-[#334155] leading-relaxed">
              <p>
                <strong className="text-[#0F172A]">Horario:</strong> {BUSINESS_INFO.hoursSummary}.{' '}
                {BUSINESS_INFO.weekendHoursNote}.
              </p>
              <p>{BUSINESS_INFO.accessNote}</p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6 lg:gap-8">
            <div className="@container p-6 md:p-9 bg-[#EFF6FF] rounded-[28px] flex flex-col gap-5">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#0F172A]">
                Soporte remoto con {BUSINESS_INFO.remoteToolName}
              </h2>
              <p className="text-base text-[#334155] leading-relaxed">
                Si el problema es de software, correo, virus o impresoras, lo arreglamos sin ir: nos
                conectamos a tu ordenador con una sesión temporal y segura de Splashtop SOS.
              </p>
              <ol className="space-y-3 text-base text-[#334155] p-0 list-none">
                {remoteSteps.map((step, index) => (
                  <li key={index} className="flex items-start gap-3.5 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white font-display text-[15px] font-extrabold shrink-0 ${STEP_TONES[index]}`}
                    >
                      {index + 1}
                    </span>
                    <span className="pt-1">{step}</span>
                  </li>
                ))}
              </ol>
              <div className="flex flex-col gap-3 @min-[32rem]:flex-row">
                <a
                  href={BUSINESS_INFO.remoteToolUrl}
                  className={`${buttonClass({ kind: 'primary', size: 'md' })} w-full @min-[32rem]:flex-1`}
                >
                  Descargar Splashtop
                </a>
                <WhatsAppButton
                  href={whatsappUrl}
                  size="md"
                  className="w-full @min-[32rem]:flex-1"
                >
                  Pedir sesión por WhatsApp
                </WhatsAppButton>
              </div>

              <details className="pt-4 border-t-2 border-[#DBEAFE] group">
                <summary className="cursor-pointer text-[15px] font-bold text-[#1D4ED8] hover:text-[#1E40AF] select-none min-h-11 flex items-center justify-between gap-3 list-none [&::-webkit-details-marker]:hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]">
                  <span>Cómo conectar en 60 segundos (3 pasos)</span>
                  <ChevronDown
                    className="w-5 h-5 shrink-0 text-[#1D4ED8] transition-transform duration-200 group-open:rotate-180"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </summary>
                <div className="pt-3 space-y-4 text-[15px] text-[#334155]">
                  <ol className="space-y-2 list-decimal list-inside leading-relaxed">
                    <li>
                      Pulsa en <strong className="text-[#0F172A]">Descargar Splashtop</strong> para
                      descargar el programa temporal para Windows o Mac.
                    </li>
                    <li>
                      Abre el archivo descargado. No instala nada permanente ni cambia tu sistema.
                    </li>
                    <li>
                      Dinos el <strong className="text-[#065F46]">código de 9 dígitos</strong>{' '}
                      por teléfono o WhatsApp y empezamos. Ves en pantalla todo lo que hacemos.
                    </li>
                  </ol>
                  <WhatsAppButton
                    href="https://wa.me/34616991741?text=Hola%20Inform%C3%A1tica%20de%20la%20Sierra%2C%20ya%20tengo%20el%20c%C3%B3digo%20de%209%20d%C3%ADgitos%20de%20Splashtop%20SOS%3A%20"
                    size="md"
                    className="w-full @min-[32rem]:w-auto"
                  >
                    Ya tengo el código de 9 dígitos
                  </WhatsAppButton>
                </div>
              </details>
            </div>

            <div className="rounded-[28px] overflow-hidden bg-[#F1F5F9] flex-1 flex flex-col justify-between">
              <svg
                viewBox="0 0 460 230"
                className="w-full h-auto block"
                role="img"
                aria-label="Mapa topográfico esquemático de la zona de cobertura de Informática de la Sierra en la Sierra Norte y Sierra Noroeste de Madrid"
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
              <div className="px-6 py-3 flex flex-wrap items-center justify-between gap-x-4 text-[15px] text-[#334155]">
                <span>Mapa de zonas · Galapagar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
