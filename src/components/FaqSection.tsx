import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 md:py-24 bg-[#F4F7FC]"
    >
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-white text-[#4338CA] border border-[#DDE5F4]">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Dudas habituales</span>
          </div>
          <h2
            id="faq-heading"
            className="mt-3 text-3xl font-semibold tracking-tight text-slate-900"
          >
            Preguntas frecuentes
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Respuestas claras sobre desplazamiento gratuito, asistencia remota, municipios
            cubiertos en la Sierra y disponibilidad 7 días.
          </p>
        </div>

        <div className="lg:col-span-8 bg-white border border-[#DDE5F4] rounded-xl px-6 divide-y divide-[#E8EEF9]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="text-[17px] font-medium text-slate-900 group-hover:text-[#4338CA] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#4338CA]' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`${item.id}-panel`}
                    className="pb-5 pr-8 text-[15px] sm:text-base text-slate-600 leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
