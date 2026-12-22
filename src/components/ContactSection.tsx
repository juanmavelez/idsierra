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

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="py-20 md:py-24 bg-white border-t border-[#DDE5F4]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE]">
            <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Atención directa</span>
          </div>
          <HeadingTag
            id="contacto-heading"
            className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Contacto y soporte remoto en Galapagar y la Sierra
          </HeadingTag>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Llámanos directamente o escríbenos por WhatsApp para concertar reparación, visita a
            domicilio sin coste de desplazamiento local o iniciar una sesión de soporte remoto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Direct Contact Block */}
          <div className="lg:col-span-6 p-6 md:p-8 bg-[#F4F7FC] border border-[#DDE5F4] rounded-xl flex flex-col justify-between gap-7">
            <div className="space-y-6">
              {contactIntent && (
                <div className="p-4 bg-white border border-[#C7D2FE] rounded-lg flex items-start justify-between gap-3">
                  <div className="space-y-1 text-sm">
                    <div className="font-semibold text-slate-900">
                      Consulta seleccionada: {contactIntent.label}
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      Al pulsar WhatsApp o Correo incluiremos automáticamente este motivo en tu
                      mensaje.
                    </p>
                  </div>
                  {onClearIntent && (
                    <button
                      type="button"
                      onClick={onClearIntent}
                      aria-label="Quitar servicio seleccionado"
                      className="p-1 text-slate-400 hover:text-slate-700 rounded-md transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}

              {/* Primary Phone & WhatsApp Action Block */}
              <div className="space-y-4">
                <div className="text-[15px] font-semibold text-slate-900">
                  Atención directa por teléfono o WhatsApp
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors tabular-nums whitespace-nowrap shrink-0"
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
                <p className="text-sm text-slate-700 leading-relaxed">
                  Puedes enviarnos una foto de la pantalla o error por WhatsApp y te orientamos al
                  momento.
                </p>
              </div>

              <div className="pt-5 border-t border-[#DDE5F4] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#4338CA] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[15px] font-semibold text-slate-900">
                      Taller y base operativa
                    </div>
                    <address className="not-italic mt-1 text-sm text-slate-700 leading-relaxed">
                      {BUSINESS_INFO.address}
                      <br />
                      {BUSINESS_INFO.cityLine}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#4338CA] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[15px] font-semibold text-slate-900">Otros teléfonos</div>
                    <div className="mt-1 space-y-1 text-sm text-slate-700">
                      {BUSINESS_INFO.secondaryPhones.map((item) => (
                        <div key={item.display}>
                          {item.label}:{' '}
                          <a
                            href={item.href}
                            className="font-semibold text-slate-900 hover:text-[#4338CA] tabular-nums whitespace-nowrap transition-colors"
                          >
                            {item.display}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#DDE5F4] flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#4338CA] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">Correo electrónico</div>
                  <a
                    href={mailtoUrl}
                    className="mt-1 inline-block text-[15px] font-semibold text-[#4338CA] hover:text-[#3730A3] hover:underline transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <div className="text-sm text-slate-600 mt-0.5">
                    Contacto directo:{' '}
                    <a
                      href={BUSINESS_INFO.directEmailHref}
                      className="hover:text-slate-900 hover:underline"
                    >
                      {BUSINESS_INFO.directEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DDE5F4] space-y-2 text-sm text-slate-700 leading-relaxed">
              <p>
                <strong className="text-slate-900">Horario:</strong> {BUSINESS_INFO.hoursSummary}.{' '}
                {BUSINESS_INFO.weekendHoursNote}.
              </p>
              <p>{BUSINESS_INFO.accessNote}</p>
            </div>
          </div>

          {/* Right Column: Matching Remote Support Card + Schematic Coverage Map */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="p-6 bg-[#F4F7FC] border border-[#DDE5F4] rounded-xl space-y-4">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-900">
                <Laptop className="w-5 h-5 text-[#4338CA] shrink-0" aria-hidden="true" />
                <span>Soporte remoto con {BUSINESS_INFO.remoteToolName}</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                Resolvemos incidencias de software, correo, virus o impresoras en remoto mediante
                una sesión temporal y segura con Splashtop SOS.
              </p>
              <ol className="space-y-1.5 text-sm text-slate-800">
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#4338CA]">1.</span>
                  <span>
                    Llámanos o escríbenos por WhatsApp al{' '}
                    <strong className="font-semibold tabular-nums whitespace-nowrap">
                      {BUSINESS_INFO.phoneDisplay}
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#4338CA]">2.</span>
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
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Abrir Splashtop SOS</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-slate-900 bg-white border border-[#DDE5F4] hover:bg-[#EEF2FF] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                  <span>Pedir sesión por WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="border border-[#DDE5F4] rounded-xl overflow-hidden bg-[#F4F7FC] flex-1 flex flex-col justify-between">
              <svg
                viewBox="0 0 420 220"
                className="w-full h-auto block"
                role="img"
                aria-label="Mapa esquemático de la zona de cobertura de ID Sierra en la Sierra Norte y Sierra Noroeste de Madrid"
              >
                <rect width="420" height="220" fill="#EEF2FF" />
                <path
                  d="M0 58 Q95 16 210 36 T420 20 L420 0 L0 0 Z"
                  fill="#DCE5FF"
                  opacity="0.82"
                />
                <path
                  d="M28 54 C96 104 166 156 232 214"
                  fill="none"
                  stroke="#C7D2FE"
                  strokeWidth="5"
                />
                <path
                  d="M28 54 C96 104 166 156 232 214"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <path d="M242 214 L250 116 L246 48" fill="none" stroke="#C7D2FE" strokeWidth="4" />
                <path
                  d="M242 214 L250 116 L246 48"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <path
                  d="M322 214 C330 144 338 88 344 16"
                  fill="none"
                  stroke="#C7D2FE"
                  strokeWidth="5"
                />
                <path
                  d="M322 214 C330 144 338 88 344 16"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <path d="M110 92 L250 86 L334 74" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
                <g
                  fill="#312E81"
                  fontSize="7.5"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                  textAnchor="middle"
                >
                  <rect x="148" y="156" width="22" height="12" rx="3" fill="#E0E7FF" />
                  <text x="159" y="165">A-6</text>
                  <rect x="234" y="138" width="28" height="12" rx="3" fill="#E0E7FF" />
                  <text x="248" y="147">M-607</text>
                  <rect x="319" y="128" width="22" height="12" rx="3" fill="#E0E7FF" />
                  <text x="330" y="137">A-1</text>
                </g>
                <g fill="#334155" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                  <circle cx="342" cy="30" r="3" fill="#4338CA" />
                  <text x="350" y="33">Buitrago</text>

                  <circle cx="250" cy="64" r="3" fill="#4338CA" />
                  <text x="257" y="67">Soto del Real</text>

                  <circle cx="335" cy="76" r="3" fill="#4338CA" />
                  <text x="342" y="79">El Molar</text>

                  <circle cx="248" cy="108" r="3" fill="#4338CA" />
                  <text x="255" y="111">Colmenar Viejo</text>

                  <circle cx="244" cy="178" r="3" fill="#4338CA" />
                  <text x="252" y="181">Tres Cantos</text>

                  <circle cx="62" cy="76" r="3" fill="#4338CA" />
                  <text x="22" y="67">Guadarrama</text>

                  <circle cx="96" cy="104" r="3" fill="#4338CA" />
                  <text x="45" y="101">Villalba</text>

                  <circle cx="42" cy="144" r="3" fill="#4338CA" />
                  <text x="16" y="160">El Escorial</text>

                  <circle cx="136" cy="138" r="3" fill="#4338CA" />
                  <text x="143" y="135">Torrelodones</text>

                  <circle cx="188" cy="186" r="3" fill="#4338CA" />
                  <text x="140" y="198">Las Rozas</text>
                </g>
                <circle cx="88" cy="140" r="20" fill="#4338CA" opacity="0.14" />
                <circle cx="88" cy="140" r="5.5" fill="#4338CA" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="26" y="176" width="114" height="22" rx="5" fill="#1E1B4B" />
                <text
                  x="83"
                  y="190"
                  fill="#FFFFFF"
                  fontSize="9.5"
                  fontWeight="600"
                  fontFamily="DM Sans, sans-serif"
                  textAnchor="middle"
                >
                  Base · Galapagar
                </text>
              </svg>
              <div className="px-4 py-2.5 bg-white border-t border-[#DDE5F4] flex items-center justify-between text-sm text-slate-600">
                <span>Base Galapagar · Sierra y Madrid</span>
                <span className="font-medium text-[#4338CA]">Y zonas cercanas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
