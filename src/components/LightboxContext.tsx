"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { works, type Work } from "@/content/works";
import { Lightbox } from "./Lightbox";

interface Ctx {
  open: (id: string, list?: Work[]) => void;
}

const LightboxCtx = createContext<Ctx | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxCtx);
  if (!ctx) throw new Error("useLightbox must be used inside <LightboxProvider>");
  return ctx;
}

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Work[]>(works);
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((id: string, l: Work[] = works) => {
    const i = l.findIndex((w) => w.id === id);
    setList(l);
    setIndex(i < 0 ? 0 : i);
  }, []);

  const value = useMemo(() => ({ open }), [open]);

  return (
    <LightboxCtx.Provider value={value}>
      {children}
      <Lightbox
        works={list}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={(i) => setIndex((i + list.length) % list.length)}
      />
    </LightboxCtx.Provider>
  );
}
