"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";

/**
 * Track contact intent without touching personal data.
 * `track` is a no-op when Vercel Analytics is not present.
 */
export function InteractionTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a");
      const href = anchor?.getAttribute("href") ?? "";

      if (href.startsWith("tel:")) {
        track("call_click", { page: pathname });
      } else if (href.includes("wa.me/")) {
        track("whatsapp_click", { page: pathname });
      }
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);

  return null;
}
