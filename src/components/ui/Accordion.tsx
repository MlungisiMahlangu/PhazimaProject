"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionItem = { q: string; a: string };

export function Accordion({
  items,
  className,
  tone = "light",
}: {
  items: AccordionItem[];
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      className={cn(
        "divide-y",
        tone === "dark" ? "divide-white/10" : "divide-mist-200",
        className,
      )}
    >
      {items.map((item, index) => (
        <AccordionPrimitive.Item key={item.q} value={`item-${index}`}>
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger
              className={cn(
                "group flex w-full items-start justify-between gap-4 py-5 text-left text-[0.98rem] font-semibold transition-colors",
                tone === "dark"
                  ? "text-white hover:text-white/80"
                  : "text-ink-900 hover:text-safety-700",
              )}
            >
              <span>{item.q}</span>
              <span
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-data-[state=open]:rotate-45",
                  tone === "dark"
                    ? "border-white/20 text-white/70"
                    : "border-mist-300 text-ink-500",
                )}
                aria-hidden
              >
                <Plus className="h-4 w-4" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="accordion-content overflow-hidden">
            <p
              className={cn(
                "pb-6 pr-10 text-sm leading-relaxed",
                tone === "dark" ? "text-white/60" : "text-ink-500",
              )}
            >
              {item.a}
            </p>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
