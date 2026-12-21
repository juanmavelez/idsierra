import { Check } from 'lucide-react';
import type { ServiceItem } from '../types/site';
import { getServiceCategoryPillClass } from '../utils/categoryTheme';
import { ModalDialog } from './ModalDialog';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (service: ServiceItem) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onRequestService,
}: ServiceDetailModalProps) {
  return (
    <ModalDialog
      open={Boolean(service)}
      onClose={onClose}
      labelledBy="service-modal-title"
      closeLabel="Cerrar detalles del servicio"
      headerMeta={
        service && (
          <div className="flex items-center gap-2 text-sm">
            <span className="font-mono tabular-nums font-semibold text-[#4338CA]">
              {service.number}
            </span>
            <span
              className={`px-2.5 py-0.5 text-xs font-semibold rounded-full ${getServiceCategoryPillClass(
                service.category
              )}`}
            >
              {service.category}
            </span>
          </div>
        )
      }
      footer={
        service && (
          <>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white border border-[#DDE5F4] rounded-lg transition-colors cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRequestService(service);
              }}
              className="px-5 py-2 text-sm font-medium text-white bg-[#4338CA] hover:bg-[#3730A3] rounded-lg transition-colors cursor-pointer"
            >
              Solicitar presupuesto de este servicio
            </button>
          </>
        )
      }
    >
      {service && (
        <div className="space-y-6">
          <div>
            <h1
              id="service-modal-title"
              className="text-2xl font-semibold tracking-tight text-slate-900"
            >
              {service.title}
            </h1>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#DDE5F4]">
            <div>
              <div className="text-sm text-slate-500">Precio orientativo</div>
              <div className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
                {service.priceLabel}
              </div>
              <div className="text-sm text-slate-500 mt-0.5">{service.priceNote}</div>
            </div>
            <div>
              <div className="text-sm text-slate-500">Plazo habitual</div>
              <div className="mt-1 text-[15px] font-medium text-slate-900">
                {service.turnaround}
              </div>
            </div>
            <div>
              <div className="text-sm text-slate-500">Garantía</div>
              <div className="mt-1 text-[15px] font-medium text-slate-900">
                {service.warranty}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[15px] font-semibold text-slate-900 mb-3">
              Qué incluye este servicio
            </h2>
            <ul className="space-y-2.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                  <Check
                    className="w-4 h-4 text-[#4338CA] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-[#EEF2FF] border border-[#C7D2FE] rounded-lg space-y-1.5">
            <div className="text-sm font-medium text-[#3730A3]">Recomendado para</div>
            <p className="text-[15px] text-slate-800">{service.idealFor}</p>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-[15px] font-semibold text-slate-900">
              {service.faq.question}
            </h2>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              {service.faq.answer}
            </p>
          </div>
        </div>
      )}
    </ModalDialog>
  );
}
