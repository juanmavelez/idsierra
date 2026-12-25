import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';
import { TextLink } from './Button';
import { PageHeader } from './PageHeader';

interface LegalPageViewProps {
  topic: 'aviso' | 'privacidad';
  onNavigate: (route: AppRoute) => void;
}

export function LegalPageView({ topic, onNavigate }: LegalPageViewProps) {
  const isPrivacy = topic === 'privacidad';

  const title = isPrivacy ? 'Política de privacidad (RGPD)' : 'Aviso legal';

  return (
    <>
      <PageHeader
        crumbs={[
          { label: 'Inicio', route: { page: 'home' } },
          { label: isPrivacy ? 'Política de privacidad' : 'Aviso legal' },
        ]}
        onNavigate={onNavigate}
        title={title}
      />
      <div className="bg-white py-10 md:py-14">
        <div className="max-w-[820px] mx-auto px-5 md:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <AppLink
              route={{ page: 'legal', topic: 'aviso' }}
              onNavigate={onNavigate}
              aria-current={!isPrivacy ? 'page' : undefined}
              className={`inline-flex items-center min-h-11 px-4 text-[15px] font-semibold rounded-full transition-colors ${
                !isPrivacy
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              Aviso legal
            </AppLink>
            <AppLink
              route={{ page: 'legal', topic: 'privacidad' }}
              onNavigate={onNavigate}
              aria-current={isPrivacy ? 'page' : undefined}
              className={`inline-flex items-center min-h-11 px-4 text-[15px] font-semibold rounded-full transition-colors ${
                isPrivacy
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-[#F1F5F9] text-[#0F172A] hover:bg-[#E2E8F0]'
              }`}
            >
              Política de privacidad
            </AppLink>
          </div>

          {isPrivacy ? (
            <div className="space-y-5 text-[17px] text-[#334155] leading-8">
              <p>
                En <strong>{BUSINESS_INFO.legalName}</strong> tratamos la información que nos
                facilitas por teléfono, WhatsApp o correo electrónico con la única finalidad de
                atender tu consulta técnica, preparar presupuestos de reparación o mantenimiento y
                prestar el soporte solicitado.
              </p>
              <div className="p-6 bg-[#F1F5F9] rounded-[20px] space-y-2 text-[16px] text-[#0F172A]">
                <div>
                  <strong>Responsable:</strong> {BUSINESS_INFO.legalName} (NIF/CIF disponible en
                  factura o bajo solicitud)
                </div>
                <div>
                  <strong>Dirección:</strong> {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}
                </div>
                <div>
                  <strong>Web oficial:</strong> {BUSINESS_INFO.domain}
                </div>
                <div>
                  <strong>Contacto de privacidad:</strong>{' '}
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
                  >
                    {BUSINESS_INFO.email}
                  </a>{' '}
                  ·{' '}
                  <a
                    href={BUSINESS_INFO.directEmailHref}
                    className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
                  >
                    {BUSINESS_INFO.directEmail}
                  </a>{' '}
                  · Tel. {BUSINESS_INFO.phoneDisplay}
                </div>
              </div>
              <p>
                <strong>Base jurídica y conservación:</strong> el tratamiento se basa en tu
                consentimiento expreso y en la ejecución de medidas precontractuales o de servicio.
                Conservamos los datos únicamente durante el tiempo necesario para gestionar tu
                incidencia y cumplir las obligaciones legales aplicables, sin cederlos a terceros
                salvo obligación legal.
              </p>
              <p>
                <strong>Estadísticas de visitas:</strong> para saber qué páginas se leen y cuántas
                personas nos llaman o escriben desde la web, contamos las visitas a cada página, los
                toques en los enlaces de teléfono, WhatsApp y correo, y la web desde la que llegas
                (por ejemplo, Google). No usamos cookies ni herramientas de terceros: lo anota
                nuestro propio servidor, alojado en Google Cloud, como cualquier petición a la web
                (página, hora, navegador y dirección IP), y borra ese registro a los 30 días. Solo
                sacamos totales por día, sin identificar a nadie ni combinarlos con otros datos, con
                base en nuestro interés legítimo en saber cómo se usa la web.
              </p>
              <p>
                <strong>Tus derechos:</strong> puedes ejercer los derechos de acceso, rectificación,
                supresión, oposición, limitación y portabilidad escribiendo a{' '}
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
                >
                  {BUSINESS_INFO.email}
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-5 text-[17px] text-[#334155] leading-8">
              <p>
                En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa de que el
                sitio web <strong>{BUSINESS_INFO.domain}</strong> es titularidad de{' '}
                <strong>{BUSINESS_INFO.legalName}</strong>, con domicilio profesional en{' '}
                {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}.
              </p>
              <div className="p-6 bg-[#F1F5F9] rounded-[20px] space-y-2 text-[16px] text-[#0F172A]">
                <div>
                  <strong>Denominación comercial:</strong> {BUSINESS_INFO.brandFullName} /{' '}
                  {BUSINESS_INFO.name}
                </div>
                <div>
                  <strong>Teléfono:</strong> +34 {BUSINESS_INFO.phoneDisplay}
                  {BUSINESS_INFO.secondaryPhones.map((phone) => (
                    <span key={phone.href}> · {phone.display}</span>
                  ))}
                </div>
                <div>
                  <strong>Correo de soporte:</strong>{' '}
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
                <div>
                  <strong>Correo directo:</strong>{' '}
                  <a
                    href={BUSINESS_INFO.directEmailHref}
                    className="text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
                  >
                    {BUSINESS_INFO.directEmail}
                  </a>
                </div>
              </div>
              <p>
                Los contenidos, esquemas y guías técnicas de este sitio web tienen carácter
                informativo. Todos los presupuestos de reparación, ampliación de componentes o
                igualas de mantenimiento se confirman expresamente con el cliente antes de
                intervenir o facturar.
              </p>
              <p>
                Este sitio no utiliza cookies publicitarias ni rastreadores de terceros; únicamente
                puede guardar localmente en tu navegador preferencias de utilidad para tu comodidad.
              </p>
            </div>
          )}

          <TextLink route={{ page: 'home' }} onNavigate={onNavigate} className="mt-10">
            Volver a portada
          </TextLink>
        </div>
      </div>
    </>
  );
}
