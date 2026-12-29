import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { FAQS } from "../data/pages";
import { useI18n } from "../lib/i18n";

export function FaqAccordion() {
  const { lang } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question.en} className="transition-colors duration-300">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="group flex w-full items-center justify-between gap-4 py-5 text-start transition-colors hover:text-[#E4C77C]"
            >
              <span className="font-editorial text-lg font-medium text-[#F8F6F2] transition-colors group-hover:text-[#E4C77C] sm:text-xl">
                {item.question[lang]}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-white/15 text-[#E4C77C] transition-colors group-hover:border-[#C8A24A]">
                {isOpen ? (
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 pe-10 text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
                {item.answer[lang]}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
