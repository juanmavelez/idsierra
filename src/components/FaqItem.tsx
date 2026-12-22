import { ChevronDown } from 'lucide-react';

interface FaqItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export function FaqItem({ question, answer, defaultOpen = false }: FaqItemProps) {
  return (
    <details open={defaultOpen} className="group bg-white rounded-[18px] px-6 py-1.5">
      <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 min-h-14 cursor-pointer font-display text-lg font-bold leading-snug text-[#0F172A]">
        <span>{question}</span>
        <ChevronDown
          className="w-[22px] h-[22px] shrink-0 text-[#2563EB] transition-transform duration-200 group-open:rotate-180"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      </summary>
      <p className="pt-1 pb-[18px] text-base leading-relaxed text-[#334155]">{answer}</p>
    </details>
  );
}
