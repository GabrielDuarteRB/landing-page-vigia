"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hook para animação de reveal on-scroll.
 *
 * - Em SSR / no-JS: o conteúdo já aparece visível (graceful degradation).
 * - Quando JS hidrata: esconde com translate-y, e revela quando entra no viewport
 *   (com rootMargin generoso) ou após 1.5s como fallback (evita cards invisíveis
 *   em ambientes como full-page screenshot do puppeteer).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  options: { rootMargin?: string; fallbackMs?: number } = {}
) {
  const { rootMargin = "0px 0px -10% 0px", fallbackMs = 1500 } = options;
  const ref = useRef<T>(null);
  const [revealed, setRevealed] = useState(true); // SSR-friendly default

  useEffect(() => {
    // Esconde na hidratação
    setRevealed(false);

    const el = ref.current;
    if (!el) {
      setRevealed(true);
      return;
    }

    // Se prefers-reduced-motion, mostra direto
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setRevealed(true);
      return;
    }

    let timeout: ReturnType<typeof setTimeout> | null = null;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
          if (timeout) clearTimeout(timeout);
        }
      },
      { rootMargin, threshold: 0.05 }
    );
    obs.observe(el);

    // Fallback: garante reveal mesmo se observer não disparar
    // (importante pra screenshots de página inteira em headless)
    timeout = setTimeout(() => setRevealed(true), fallbackMs);

    return () => {
      obs.disconnect();
      if (timeout) clearTimeout(timeout);
    };
  }, [rootMargin, fallbackMs]);

  return { ref, revealed };
}
