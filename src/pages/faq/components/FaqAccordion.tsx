import { useState } from 'react';
import type { FaqItem } from '@/pages/faq/faqs';

interface FaqAccordionProps {
  items: FaqItem[];
  idPrefix: string;
}

export default function FaqAccordion({ items, idPrefix }: FaqAccordionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-6 border-t border-forest/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-forest/15">
            <h3 className="font-display text-lg md:text-xl leading-snug text-forest">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-panel-${i}`}
                className="w-full flex items-start justify-between gap-4 py-5 text-left cursor-pointer group"
              >
                <span>{item.q}</span>
                <span
                  className={`shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'rotate-45 bg-lime border-lime text-forest' : 'border-forest/25 group-hover:border-forest/60'
                  }`}
                >
                  <i className="ri-add-line" />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? 'max-h-[600px] opacity-100 pb-6' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-forest/75 text-sm md:text-base leading-relaxed max-w-3xl">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}