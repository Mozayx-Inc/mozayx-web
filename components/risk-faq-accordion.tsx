"use client";

import { ChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion";
import { FAQ_ENTRIES } from "@/lib/mozayx-data";

export function RiskFaqAccordion() {
  return (
    <Accordion
      defaultValue={[FAQ_ENTRIES[0].id]}
      className="divide-y divide-[#FCF5EE]/10"
    >
      {FAQ_ENTRIES.map((item) => (
        <AccordionItem key={item.id} value={item.id} className="border-0">
          <AccordionHeader>
            <AccordionTrigger className="group flex w-full items-center justify-between gap-4 py-5 text-left text-base font-medium text-[#FCF5EE] transition-colors hover:text-[#B0F929] sm:text-lg">
              <span>{item.question}</span>
              <ChevronDown
                className="h-5 w-5 shrink-0 text-[#A9A7A0] transition-transform duration-200 group-data-open:rotate-180"
                aria-hidden="true"
              />
            </AccordionTrigger>
          </AccordionHeader>
          <AccordionPanel className="pb-5">
            <p className="max-w-[62ch] text-sm leading-relaxed text-[#A9A7A0] sm:text-base">
              {item.answer}
            </p>
          </AccordionPanel>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
