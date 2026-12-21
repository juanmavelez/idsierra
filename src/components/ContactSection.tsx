import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Laptop, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../data/siteData';
import type { InquiryRecord } from '../types/site';

interface ContactSectionProps {
  preselectedService: string;
  prefilledMessage: string;
  preselectedClientType?: 'Particular' | 'Empresa';
}

const STORAGE_KEY = 'idsierra_inquiries';

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  privacy?: string;
}

function loadSavedInquiries(): InquiryRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as InquiryRecord[]) : [];
  } catch {
    return [];
  }
}

export function ContactSection({
  preselectedService,
  prefilledMessage,
  preselectedClientType,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [clientType, setClientType] = useState<'Particular' | 'Empresa'>(
    preselectedClientType || 'Particular'
  );
  const [serviceName, setServiceName] = useState(
    preselectedService || SERVICES[1].title
  );
  const [urgency, setUrgency] = useState('Normal (24 – 48 h)');
  const [message, setMessage] = useState(prefilledMessage || '');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<InquiryRecord[]>([]);

  useEffect(() => {
    setRecentInquiries(loadSavedInquiries());
  }, []);

  useEffect(() => {
    if (preselectedClientType) {
      setClientType(preselectedClientType);
    }
  }, [preselectedClientType]);

  useEffect(() => {
    if (preselectedService) {
      setServiceName(preselectedService);
      setSubmittedRecord(null);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefilledMessage) {
      setMessage(prefilledMessage);
      setSubmittedRecord(null);
    }
  }, [prefilledMessage]);

  const handleRequestRemoteSupport = () => {
    setServiceName('Soporte técnico a domicilio y asistencia remota');
    setUrgency('Urgente (hoy si es posible)');
    setMessage(
      'Hola, necesito una sesión de soporte remoto con Splashtop SOS para revisar una incidencia en mi equipo. Por favor, confirmadme disponibilidad.'
    );
    setSubmittedRecord(null);
    const messageEl = document.getElementById('contact-message');
    if (messageEl) {
      messageEl.focus();
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Introduce tu nombre completo.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      next.email = 'Introduce un correo electrónico válido.';
    }
    if (phone.trim()) {
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 9 || digits.length > 15) {
        next.phone = 'Introduce un teléfono válido (al menos 9 dígitos).';
      }
    }
    if (message.trim().length < 12) {
      next.message = 'Cuéntanos brevemente qué ocurre con tu equipo o red.';
    }
    if (!privacyAccepted) {
      next.privacy = 'Debes aceptar la política de privacidad para enviar la consulta.';
    }
    return next;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const reference = `IDS-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    const record: InquiryRecord = {
      reference,
      createdAt: new Date().toLocaleDateString('es-ES', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      clientType,
      serviceName,
      urgency,
      message: message.trim(),
    };

    const updated = [record, ...recentInquiries].slice(0, 3);
    setRecentInquiries(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }

    setSubmittedRecord(record);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
    setPrivacyAccepted(false);
    setErrors({});
  };

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="py-20 md:py-24 bg-white border-t border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8">
        <div className="max-w-2xl mb-12">
          <h2
            id="contacto-heading"
            className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
          >
            Contacto y soporte remoto en Galapagar
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Llámanos directamente o envíanos tu consulta para concertar visita a domicilio sin
            coste de desplazamiento, pedir una iguala de mantenimiento o iniciar una sesión de
            soporte remoto.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Local NAP Details, Remote Support & Map */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">
                    Ubicación y zona de servicio
                  </div>
                  <address className="not-italic mt-0.5 text-[15px] text-slate-600 leading-relaxed">
                    {BUSINESS_INFO.address}
                    <br />
                    {BUSINESS_INFO.cityLine}
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">
                    Teléfonos de contacto
                  </div>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-0.5 inline-block text-lg font-semibold text-[#1D4ED8] hover:text-[#1E40AF] tabular-nums transition-colors"
                  >
                    +34 {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <div className="mt-1 space-y-0.5 text-sm text-slate-600">
                    {BUSINESS_INFO.secondaryPhones.map((item) => (
                      <div key={item.display}>
                        {item.label}:{' '}
                        <a
                          href={item.href}
                          className="hover:text-slate-900 tabular-nums transition-colors"
                        >
                          {item.display}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="w-5 h-5 text-[#15803D] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">WhatsApp directo</div>
                  <p className="mt-0.5 text-sm text-slate-600">
                    Envíanos fotos del error o solicita cita rápida por mensaje.
                  </p>
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Escribir al {BUSINESS_INFO.whatsappDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="text-[15px] font-semibold text-slate-900">Correo electrónico</div>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="mt-0.5 inline-block text-[15px] text-slate-700 hover:text-[#1D4ED8] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                  <div className="text-sm text-slate-500 mt-0.5">
                    Ventas:{' '}
                    <a href={BUSINESS_INFO.salesEmailHref} className="hover:text-slate-800">
                      {BUSINESS_INFO.salesEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Remote Support Access Card — Splashtop SOS */}
            <div className="p-5 sm:p-6 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
              <div className="flex items-center gap-2.5 text-[15px] font-semibold text-slate-900">
                <Laptop className="w-5 h-5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span>Soporte remoto con {BUSINESS_INFO.remoteToolName}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Resolvemos incidencias de software, correo, virus o impresoras en remoto mediante
                una sesión temporal y segura con Splashtop SOS.
              </p>
              <ol className="space-y-1.5 text-sm text-slate-700">
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#1D4ED8]">1.</span>
                  <span>
                    Llámanos o escríbenos por WhatsApp al{' '}
                    <strong className="font-semibold tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="font-mono font-semibold text-[#1D4ED8]">2.</span>
                  <span>
                    Abre <strong>Splashtop SOS</strong> y pásanos el código de sesión de 9 dígitos.
                  </span>
                </li>
              </ol>
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={BUSINESS_INFO.remoteToolUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Abrir Splashtop SOS</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleRequestRemoteSupport}
                  className="py-2.5 px-4 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Pedir sesión por formulario
                </button>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-200">
              <h3 className="text-[15px] font-semibold text-slate-900 mb-3">
                Disponibilidad y horario
              </h3>
              <dl className="divide-y divide-slate-100 text-[15px]">
                {BUSINESS_INFO.hours.map((entry) => (
                  <div key={entry.days} className="py-2 flex items-center justify-between gap-4">
                    <dt className="text-slate-600">{entry.days}</dt>
                    <dd className="font-medium text-slate-900 tabular-nums text-right">
                      {entry.time}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                {BUSINESS_INFO.accessNote}
              </p>
            </div>

            {/* Clean Architectural Map of Sierra Norte & Noroeste de Madrid */}
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <svg
                viewBox="0 0 420 220"
                className="w-full h-auto block"
                role="img"
                aria-label="Mapa esquemático de la zona de cobertura de ID Sierra en la Sierra Norte y Sierra Noroeste de Madrid"
              >
                <rect width="420" height="220" fill="#F1F5F9" />
                {/* Sierra mountain contour bands */}
                <path
                  d="M0 58 Q95 16 210 36 T420 20 L420 0 L0 0 Z"
                  fill="#E2E8F0"
                  opacity="0.72"
                />
                {/* Main highways: A-6 (West), M-607 (Center), A-1 (East) */}
                <path
                  d="M28 54 C96 104 166 156 232 214"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="5"
                />
                <path
                  d="M28 54 C96 104 166 156 232 214"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                <path
                  d="M242 214 L250 116 L246 48"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="4"
                />
                <path
                  d="M242 214 L250 116 L246 48"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <path
                  d="M322 214 C330 144 338 88 344 16"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="5"
                />
                <path
                  d="M322 214 C330 144 338 88 344 16"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
                {/* Cross-corridor M-608 */}
                <path
                  d="M110 92 L250 86 L334 74"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                {/* Highway labels */}
                <g fill="#475569" fontSize="7.5" fontWeight="600" fontFamily="DM Sans, sans-serif" textAnchor="middle">
                  <rect x="148" y="156" width="22" height="12" rx="3" fill="#E2E8F0" />
                  <text x="159" y="165">A-6</text>
                  <rect x="234" y="138" width="28" height="12" rx="3" fill="#E2E8F0" />
                  <text x="248" y="147">M-607</text>
                  <rect x="319" y="128" width="22" height="12" rx="3" fill="#E2E8F0" />
                  <text x="330" y="137">A-1</text>
                </g>
                {/* Municipality nodes */}
                <g fill="#475569" fontSize="8.5" fontFamily="DM Sans, sans-serif">
                  <circle cx="342" cy="30" r="3" fill="#64748B" />
                  <text x="350" y="33">Buitrago</text>

                  <circle cx="250" cy="64" r="3" fill="#64748B" />
                  <text x="257" y="67">Soto del Real</text>

                  <circle cx="335" cy="76" r="3" fill="#64748B" />
                  <text x="342" y="79">El Molar</text>

                  <circle cx="248" cy="108" r="3" fill="#64748B" />
                  <text x="255" y="111">Colmenar Viejo</text>

                  <circle cx="244" cy="178" r="3" fill="#64748B" />
                  <text x="252" y="181">Tres Cantos</text>

                  <circle cx="62" cy="76" r="3" fill="#64748B" />
                  <text x="22" y="67">Guadarrama</text>

                  <circle cx="96" cy="104" r="3" fill="#64748B" />
                  <text x="45" y="101">Villalba</text>

                  <circle cx="42" cy="144" r="3" fill="#64748B" />
                  <text x="16" y="160">El Escorial</text>

                  <circle cx="136" cy="138" r="3" fill="#64748B" />
                  <text x="143" y="135">Torrelodones</text>

                  <circle cx="188" cy="186" r="3" fill="#64748B" />
                  <text x="140" y="198">Las Rozas</text>
                </g>
                {/* Galapagar HQ marker */}
                <circle cx="88" cy="140" r="20" fill="#1D4ED8" opacity="0.12" />
                <circle cx="88" cy="140" r="5.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
                <rect x="26" y="176" width="114" height="22" rx="5" fill="#0F172A" />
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
              <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-sm text-slate-600">
                <span>Base Galapagar · Sierra y Madrid</span>
                <span className="font-medium text-slate-500">Y zonas cercanas</span>
              </div>
            </div>
          </div>

          {/* Validated Contact & Quote Form */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div className="p-8 bg-slate-50 border border-slate-200 rounded-xl space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">
                      Solicitud registrada correctamente
                    </h3>
                    <p className="mt-1.5 text-[15px] text-slate-600 leading-relaxed">
                      Hemos anotado tu consulta sobre{' '}
                      <strong className="text-slate-900 font-medium">
                        {submittedRecord.serviceName}
                      </strong>
                      . Para atención inmediata puedes llamarnos al{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#1D4ED8] tabular-nums hover:underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>{' '}
                      o escribirnos por{' '}
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#15803D] hover:underline"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <div className="py-3.5 px-4 bg-white border border-slate-200 rounded-lg flex flex-wrap items-center justify-between gap-3 text-[15px]">
                  <span className="text-slate-500">Número de referencia</span>
                  <span className="font-mono font-medium text-slate-900 tabular-nums">
                    {submittedRecord.reference}
                  </span>
                </div>

                <p className="text-sm text-slate-500 leading-relaxed">
                  Nota: esta vista previa guarda la solicitud localmente en tu navegador. Al
                  publicar la web bajo tu dominio, conecta este formulario a tu servidor de
                  correo ({BUSINESS_INFO.email}) para recibir los avisos directamente.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 md:p-8 bg-slate-50 border border-slate-200 rounded-xl space-y-5"
              >
                <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
                  {(['Particular', 'Empresa'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setClientType(type)}
                      className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        clientType === type
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Nombre y apellidos *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Ej. Ana Gómez"
                      className={`w-full h-11 px-3.5 text-[15px] bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                        errors.name ? 'border-red-500' : 'border-slate-300 focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="tu@correo.es"
                      className={`w-full h-11 px-3.5 text-[15px] bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 transition-colors ${
                        errors.email ? 'border-red-500' : 'border-slate-300 focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Teléfono (recomendado)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="600 123 456"
                      className={`w-full h-11 px-3.5 text-[15px] bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 tabular-nums transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-slate-300 focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-urgency"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Prioridad estimada
                    </label>
                    <select
                      id="contact-urgency"
                      value={urgency}
                      onChange={(e) => setUrgency(e.target.value)}
                      className="w-full h-11 px-3.5 text-[15px] bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-[#1D4ED8] transition-colors"
                    >
                      <option>Normal (24 – 48 h)</option>
                      <option>Urgente (hoy si es posible)</option>
                      <option>Planificación / Iguala empresa</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Servicio relacionado
                  </label>
                  <select
                    id="contact-service"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full h-11 px-3.5 text-[15px] bg-white border border-slate-300 rounded-lg text-slate-900 focus:border-[#1D4ED8] transition-colors"
                  >
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                    <option value="Otra consulta técnica">Otra consulta técnica</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Descripción del problema o necesidad *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Indica tu municipio, marca/modelo del equipo, síntomas o número de puestos si eres empresa."
                    className={`w-full px-3.5 py-3 text-[15px] bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 resize-y transition-colors ${
                      errors.message ? 'border-red-500' : 'border-slate-300 focus:border-[#1D4ED8]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyAccepted}
                      onChange={(e) => {
                        setPrivacyAccepted(e.target.checked);
                        if (errors.privacy) setErrors((prev) => ({ ...prev, privacy: undefined }));
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-300 accent-[#1D4ED8]"
                    />
                    <span className="text-sm text-slate-600 leading-relaxed">
                      Acepto que ID Sierra utilice estos datos exclusivamente para responder a mi
                      solicitud de presupuesto o soporte técnico.
                    </span>
                  </label>
                  {errors.privacy && (
                    <p className="mt-1 text-sm text-red-600" role="alert">
                      {errors.privacy}
                    </p>
                  )}
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-sm text-slate-500">
                    Desplazamiento gratuito en Galapagar y zona cercana.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-[15px] font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Enviar solicitud
                  </button>
                </div>
              </form>
            )}

            {recentInquiries.length > 0 && (
              <div className="mt-6 pt-5 border-t border-slate-200">
                <div className="text-sm font-medium text-slate-600 mb-2.5">
                  Tus solicitudes recientes en este navegador
                </div>
                <ul className="divide-y divide-slate-100 text-sm">
                  {recentInquiries.map((item) => (
                    <li
                      key={item.reference}
                      className="py-2 flex flex-wrap items-center justify-between gap-2 text-slate-600"
                    >
                      <span className="truncate max-w-[340px]">
                        <strong className="font-mono text-slate-900 tabular-nums">
                          {item.reference}
                        </strong>{' '}
                        · {item.serviceName}
                      </span>
                      <span className="text-slate-500 tabular-nums">{item.createdAt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
