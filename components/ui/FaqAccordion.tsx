"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { BdiText } from "./BdiText";

export type FaqItem = { q: string; a: string };

type Props = {
  items: FaqItem[];
  defaultOpenIndex?: number;
};

/**
 * Site-wide FAQ accordion, same standard as the live Ulas one:
 * - One card per question, first item open by default, one open at a time.
 * - Native <button> with aria-expanded and aria-controls, so Enter, Space
 *   and focus work from the keyboard; the panel is a labelled region.
 * - Smooth open and close through a grid-template-rows transition.
 * - Every answer stays in the HTML while closed (inert, aria-hidden), so
 *   the full FAQ text remains crawlable without JavaScript interaction.
 * - Layout uses flex and logical text alignment only, so Arabic RTL
 *   mirrors on its own. Colours are the Healix brand tokens.
 */
export function FaqAccordion({ items, defaultOpenIndex = 0 }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenIndex >= 0 ? defaultOpenIndex : null
  );
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, "");

  if (!items.length) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `faq-${baseId}-btn-${idx}`;
        const panelId = `faq-${baseId}-panel-${idx}`;
        return (
          <div
            key={item.q}
            className={`overflow-hidden rounded-2xl border bg-white shadow-soft transition-colors duration-300 ${
              isOpen ? "border-action/50" : "border-line"
            }`}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-action sm:px-6 sm:py-5"
              >
                <span className="text-base font-bold leading-7 text-navy sm:text-lg sm:leading-8">
                  <BdiText text={item.q} />
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 bg-action text-white"
                      : "bg-mist text-action"
                  }`}
                >
                  <ChevronDown
                    className="h-[18px] w-[18px]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid motion-safe:transition-[grid-template-rows] motion-safe:duration-300 motion-safe:ease-in-out ${
                isOpen ? "[grid-template-rows:1fr]" : "[grid-template-rows:0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-t border-line-soft px-5 pb-5 pt-4 text-[15px] leading-8 text-slate-strong sm:px-6 sm:text-base">
                  <BdiText text={item.a} />
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
