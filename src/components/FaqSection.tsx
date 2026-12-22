import { FAQ_ITEMS } from '../data/siteData';
import { FaqItem } from './FaqItem';
import { SectionHeader } from './SectionHeader';

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-[#F1F5F9]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 py-14 md:py-24 flex flex-wrap items-start gap-x-16 gap-y-10">
        <SectionHeader
          className="flex-[1_1_300px] min-w-0"
          label="Respuestas claras"
          id="faq-heading"
          title="Preguntas frecuentes"
          lead="Información directa sobre desplazamiento gratuito, asistencia remota, municipios cubiertos en la Sierra y disponibilidad 7 días."
        />
        <div className="flex-[2_1_520px] min-w-0 flex flex-col gap-3">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqItem
              key={item.id}
              question={item.question}
              answer={item.answer}
              defaultOpen={idx === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
