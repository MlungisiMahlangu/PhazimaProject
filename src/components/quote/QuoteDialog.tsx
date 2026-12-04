"use client";

import dynamic from "next/dynamic";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Phone, Mail } from "lucide-react";
import { site } from "@/data/site";

const QuoteForm = dynamic(
  () => import("@/components/quote/QuoteForm").then((mod) => mod.QuoteForm),
  {
    ssr: false,
    loading: () => (
      <div className="h-72 animate-pulse rounded-2xl bg-mist-100" aria-hidden />
    ),
  },
);

type QuoteDialogProps = {
  service: string;
  source: string;
  onClose: () => void;
};

export function QuoteDialog({ service, source, onClose }: QuoteDialogProps) {
  return (
    <Dialog.Root open onOpenChange={(next) => (next ? undefined : onClose())}>
      <Dialog.Portal>
        <Dialog.Overlay className="quote-overlay fixed inset-0 z-[80] bg-ink-950/60 backdrop-blur-sm" />
        <Dialog.Content className="quote-panel fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col overflow-y-auto bg-white shadow-2xl">
          <div className="relative bg-ink-900 px-6 pt-7 pb-6 text-white">
            <Dialog.Close asChild>
              <button
                type="button"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close quote form"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </Dialog.Close>
            <p className="text-[0.65rem] font-bold tracking-[0.2em] text-safety-400 uppercase">
              Request a quote
            </p>
            <Dialog.Title className="mt-2 pr-10 font-display text-2xl font-semibold leading-tight text-white">
              Tell us about the project
            </Dialog.Title>
            <Dialog.Description className="mt-2 text-[0.82rem] leading-relaxed text-white/65">
              We assess each site properly before quoting. Share a few details and we will
              arrange the next step.
            </Dialog.Description>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[0.78rem] font-medium text-white/75">
              <a href={site.phone.href} className="inline-flex items-center gap-1.5 hover:text-white">
                <Phone className="h-3.5 w-3.5 text-safety-400" aria-hidden />
                {site.phone.display}
              </a>
              <a href={site.emailHref} className="inline-flex items-center gap-1.5 hover:text-white">
                <Mail className="h-3.5 w-3.5 text-safety-400" aria-hidden />
                Email us
              </a>
            </div>
          </div>
          <div className="flex flex-1 flex-col px-6 py-6">
            <QuoteForm defaultService={service} source={source} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
