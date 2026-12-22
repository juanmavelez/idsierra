import { ArrowLeft } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import type { AppRoute } from '../types/site';
import { AppLink } from './AppLink';

interface LegalPageViewProps {
  topic: 'aviso' | 'privacidad';
  onNavigate: (route: AppRoute) => void;
}

export function LegalPageView({ topic, onNavigate }: LegalPageViewProps) {
  const isPrivacy = topic === 'privacidad';

  return (
    <div className="bg-white py-12 md:py-16">
      <div className="max-w-[820px] mx-auto px-5 md:px-8">
        <nav
          aria-label="Migas de pan"
          className="text-sm text-[#475569] mb-6 flex flex-wrap items-center gap-2"
        >
          <AppLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            className="hover:text-[#0F172A] hover:underline underline-offset-4"
          >
            Inicio
          </AppLink>
          <span aria-hidden="true">/</span>
          <span className="text-[#0F172A] font-medium">
            {isPrivacy ? 'Política de privacidad' : 'Aviso legal'}
          </span>
        </nav>

        <div className="flex items-center gap-2 mb-8">
          <AppLink
            route={{ page: 'legal', topic: 'aviso' }}
            onNavigate={onNavigate}
            aria-current={!isPrivacy ? 'page' : undefined}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors ${
              !isPrivacy
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#2563EB]'
            }`}
          >
            Aviso legal
          </AppLink>
          <AppLink
            route={{ page: 'legal', topic: 'privacidad' }}
            onNavigate={onNavigate}
            aria-current={isPrivacy ? 'page' : undefined}
            className={`px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors ${
              isPrivacy
                ? 'bg-[#2563EB] text-white border-[#2563EB]'
                : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#2563EB]'
            }`}
          >
            Política de privacidad
          </AppLink>
        </div>

        {isPrivacy ? (
          <div className="space-y-5 text-[15px] text-[#334155] leading-relaxed">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">
              Política de privacidad (RGPD)
            </h1>
            <p>
              En <strong>{BUSINESS_INFO.legalName}</strong> tratamos la información que nos facilitas
              por teléfono, WhatsApp o correo electrónico con la única finalidad de atender tu
              consulta técnica, preparar presupuestos de reparación o mantenimiento y prestar el
              soporte solicitado.
            </p>
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-1.5 text-sm text-[#0F172A]">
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
                <a href={BUSINESS_INFO.emailHref} className="text-[#2563EB] hover:underline">
                  {BUSINESS_INFO.email}
                </a>{' '}
                ·{' '}
                <a href={BUSINESS_INFO.directEmailHref} className="text-[#2563EB] hover:underline">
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
              <strong>Tus derechos:</strong> puedes ejercer los derechos de acceso, rectificación,
              supresión, oposición, limitación y portabilidad escribiendo a{' '}
              <a href={BUSINESS_INFO.emailHref} className="text-[#2563EB] hover:underline">
                {BUSINESS_INFO.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="space-y-5 text-[15px] text-[#334155] leading-relaxed">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A]">Aviso legal</h1>
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa de que el sitio
              web <strong>{BUSINESS_INFO.domain}</strong> es titularidad de{' '}
              <strong>{BUSINESS_INFO.legalName}</strong>, con domicilio profesional en{' '}
              {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}.
            </p>
            <div className="p-5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl space-y-1.5 text-sm text-[#0F172A]">
              <div>
                <strong>Denominación comercial:</strong> {BUSINESS_INFO.brandFullName} /{' '}
                {BUSINESS_INFO.name}
              </div>
              <div>
                <strong>Teléfono:</strong> +34 {BUSINESS_INFO.phoneDisplay} ·{' '}
                {BUSINESS_INFO.secondaryPhones[0].display}
              </div>
              <div>
                <strong>Correo de soporte:</strong>{' '}
                <a href={BUSINESS_INFO.emailHref} className="text-[#2563EB] hover:underline">
                  {BUSINESS_INFO.email}
                </a>
              </div>
              <div>
                <strong>Correo directo:</strong>{' '}
                <a href={BUSINESS_INFO.directEmailHref} className="text-[#2563EB] hover:underline">
                  {BUSINESS_INFO.directEmail}
                </a>
              </div>
            </div>
            <p>
              Los contenidos, esquemas y guías técnicas de este sitio web tienen carácter
              informativo. Todos los presupuestos de reparación, ampliación de componentes o
              igualas de mantenimiento se confirman expresamente con el cliente antes de intervenir o
              facturar.
            </p>
            <p>
              Este sitio no utiliza cookies publicitarias ni rastreadores de terceros; únicamente
              puede guardar localmente en tu navegador preferencias de utilidad para tu comodidad.
            </p>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-[#E2E8F0]">
          <AppLink
            route={{ page: 'home' }}
            onNavigate={onNavigate}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Volver a portada</span>
          </AppLink>
        </div>
      </div>
    </div>
  );
}
