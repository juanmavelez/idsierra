import { BUSINESS_INFO } from '../data/siteData';
import { ModalDialog } from './ModalDialog';

export type LegalTopic = 'aviso' | 'privacidad' | null;

interface LegalModalProps {
  topic: LegalTopic;
  onChangeTopic: (topic: LegalTopic) => void;
  onClose: () => void;
}

/**
 * Accessible legal notice & RGPD privacy modal linked from the contact form and footer.
 */
export function LegalModal({ topic, onChangeTopic, onClose }: LegalModalProps) {
  const isPrivacy = topic === 'privacidad';

  return (
    <ModalDialog
      open={Boolean(topic)}
      onClose={onClose}
      labelledBy="legal-modal-title"
      closeLabel="Cerrar información legal"
      headerMeta={
        <div role="tablist" aria-label="Documentación legal" className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={!isPrivacy}
            onClick={() => onChangeTopic('aviso')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              !isPrivacy
                ? 'bg-[#4338CA] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-[#EEF2FF]'
            }`}
          >
            Aviso legal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isPrivacy}
            onClick={() => onChangeTopic('privacidad')}
            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
              isPrivacy
                ? 'bg-[#4338CA] text-white'
                : 'text-slate-600 hover:text-slate-900 hover:bg-[#EEF2FF]'
            }`}
          >
            Política de privacidad
          </button>
        </div>
      }
      footer={
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors cursor-pointer"
        >
          Entendido
        </button>
      }
    >
      {isPrivacy ? (
        <div className="space-y-4 text-[15px] text-slate-600 leading-relaxed">
          <h1
            id="legal-modal-title"
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            Política de privacidad (RGPD)
          </h1>
          <p>
            En <strong>{BUSINESS_INFO.legalName}</strong> tratamos la información que nos facilitas por
            teléfono, WhatsApp o correo electrónico con la única finalidad de atender tu consulta
            técnica, preparar presupuestos de reparación o mantenimiento y prestar el soporte
            solicitado.
          </p>
          <div className="p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg space-y-1.5 text-sm text-slate-700">
            <div>
              <strong>Responsable:</strong> {BUSINESS_INFO.legalName} (NIF/CIF disponible bajo
              solicitud o factura)
            </div>
            <div>
              <strong>Dirección:</strong> {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}
            </div>
            <div>
              <strong>Contacto de privacidad:</strong> {BUSINESS_INFO.email} · Tel.{' '}
              {BUSINESS_INFO.phoneDisplay}
            </div>
          </div>
          <p>
            <strong>Base jurídica y conservación:</strong> el tratamiento se basa en tu consentimiento
            expreso y en la ejecución de medidas precontractuales o de servicio. Conservamos los
            datos únicamente durante el tiempo necesario para gestionar tu incidencia y las
            obligaciones legales aplicables, sin cederlos a terceros salvo obligación legal.
          </p>
          <p>
            <strong>Tus derechos:</strong> puedes ejercer los derechos de acceso, rectificación,
            supresión, oposición, limitación y portabilidad escribiendo a{' '}
            <a href={BUSINESS_INFO.emailHref} className="text-[#4338CA] hover:underline">
              {BUSINESS_INFO.email}
            </a>
            .
          </p>
        </div>
      ) : (
        <div className="space-y-4 text-[15px] text-slate-600 leading-relaxed">
          <h1
            id="legal-modal-title"
            className="text-2xl font-semibold tracking-tight text-slate-900"
          >
            Aviso legal
          </h1>
          <p>
            En cumplimiento del artículo 10 de la Ley 34/2002 (LSSI-CE), se informa de que el
            presente sitio web es titularidad de <strong>{BUSINESS_INFO.legalName}</strong>, con
            domicilio profesional en {BUSINESS_INFO.address}, {BUSINESS_INFO.cityLine}.
          </p>
          <div className="p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg space-y-1.5 text-sm text-slate-700">
            <div>
              <strong>Denominación comercial:</strong> {BUSINESS_INFO.name} / {BUSINESS_INFO.legalName}
            </div>
            <div>
              <strong>Teléfono:</strong> +34 {BUSINESS_INFO.phoneDisplay} ·{' '}
              {BUSINESS_INFO.secondaryPhones[0].display}
            </div>
            <div>
              <strong>Correo electrónico:</strong> {BUSINESS_INFO.email}
            </div>
          </div>
          <p>
            Los contenidos, guías técnicas y fotografías de este sitio web tienen carácter
            informativo. Todos los presupuestos de reparación, ampliación de componentes o igualas de
            mantenimiento se confirman expresamente con el cliente antes de intervenir o facturar.
          </p>
          <p>
            Este sitio no utiliza cookies publicitarias ni rastreadores de terceros; únicamente puede
            guardar localmente en tu navegador preferencias de utilidad y referencias de consulta para
            tu comodidad.
          </p>
        </div>
      )}
    </ModalDialog>
  );
}
