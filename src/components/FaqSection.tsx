import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-20 bg-white border-t border-[#E2E8F0]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[#047857]">
            Respuestas claras
          </div>
          <h2
            id="faq-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#0F172A]"
          >
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base text-[#475569] leading-relaxed">
            Información directa sobre desplazamiento gratuito, asistencia remota, municipios
            cubiertos en la Sierra y disponibilidad 7 días.
          </p>
        </div>

        <div className="lg:col-span-8 bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl px-6 divide-y divide-[#E2E8F0]">
          {FAQ_ITEMS.map((item, idx) => (
            <details key={item.id} open={idx === 0} className="group">
              <summary className="list-none [&::-webkit-details-marker]:hidden w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer">
                <span className="text-[17px] font-medium text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {item.question}
                </span>
                <ChevronDown
                  className="w-5 h-5 shrink-0 text-[#64748B] transition-transform duration-200 group-open:rotate-180 group-open:text-[#2563EB]"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-5 pr-8 text-[15px] sm:text-base text-[#334155] leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
