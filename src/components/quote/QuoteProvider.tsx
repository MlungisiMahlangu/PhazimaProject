"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import dynamic from "next/dynamic";

const QuoteDialog = dynamic(
  () => import("@/components/quote/QuoteDialog").then((mod) => mod.QuoteDialog),
  { ssr: false, loading: () => null },
);

type QuoteContextValue = {
  openQuote: (service?: string, source?: string) => void;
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
  const [source, setSource] = useState("quote-modal");

  const openQuote = useCallback((nextService?: string, nextSource?: string) => {
    setService(nextService ?? "");
    setSource(nextSource ?? "quote-modal");
    setOpen(true);
  }, []);

  const closeQuote = useCallback(() => setOpen(false), []);

  const value = useMemo(() => ({ openQuote, closeQuote }), [openQuote, closeQuote]);

  return (
    <QuoteContext.Provider value={value}>
      {children}
      {open ? (
        <QuoteDialog
          key={`${service}-${source}-${open}`}
          service={service}
          source={source}
          onClose={closeQuote}
        />
      ) : null}
    </QuoteContext.Provider>
  );
}
