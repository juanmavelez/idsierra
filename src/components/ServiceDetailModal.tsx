import { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import type { ServiceItem } from '../types/site';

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
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="font-mono tabular-nums font-medium text-slate-700">
              {service.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{service.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalles del servicio"
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h3
              id="service-modal-title"
              className="text-2xl font-semibold tracking-tight text-slate-900"
            >
              {service.title}
            </h3>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-slate-200">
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
            <h4 className="text-[15px] font-semibold text-slate-900 mb-3">
              Qué incluye este servicio
            </h4>
            <ul className="space-y-2.5">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-slate-700">
                  <Check
                    className="w-4 h-4 text-[#1D4ED8] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
            <div className="text-sm font-medium text-slate-500">Recomendado para</div>
            <p className="text-[15px] text-slate-800">{service.idealFor}</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="text-[15px] font-semibold text-slate-900">
              {service.faq.question}
            </h4>
            <p className="text-[15px] text-slate-600 leading-relaxed">
              {service.faq.answer}
            </p>
          </div>
        </div>

        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 bg-white border border-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestService(service);
            }}
            className="px-5 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer"
          >
            Solicitar presupuesto de este servicio
          </button>
        </div>
      </div>
    </div>
  );
}
