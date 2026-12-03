"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Phone, Mail } from "lucide-react";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { site } from "@/data/site";

type QuoteContextValue = {
  openQuote: (service?: string) => void;
  closeQuote: () => void;
};

const QuoteContext = createContext<QuoteContextValue | null>(null);

export function useQuote() {
  const context = useContext(QuoteContext);
  if (!context) throw new Error("useQuote must be used within QuoteProvider");
  return context;
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [service, setService] = useState("");

  const openQuote = useCallback((nextService?: string) => {
    setService(nextService ?? "");
    setOpen(true);
  }, []);

  const closeQuote = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openQuote, closeQuote }), [openQuote, closeQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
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
              <QuoteForm key={`${service}-${open}`} defaultService={service} />
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </QuoteContext.Provider>
  );
}
