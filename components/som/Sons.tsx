"use client";

import { pararServo, tocar } from "@/lib/som/sintetizador";
import { useEffect } from "react";

const CLICAVEIS = "a, button, summary, .chip";

// Um "tic" discreto em qualquer link ou botão. Quem tem som próprio marca-se com data-som-proprio.
export default function Sons() {
  useEffect(() => {
    const aoApertar = (e: PointerEvent) => {
      if (e.button !== 0 || !(e.target instanceof Element)) return;
      const alvo = e.target.closest(CLICAVEIS);
      if (!alvo || alvo.closest("[data-som-proprio]")) return;
      tocar("clique");
    };
    const aoEsconder = () => {
      if (document.hidden) pararServo();
    };

    document.addEventListener("pointerdown", aoApertar);
    document.addEventListener("visibilitychange", aoEsconder);
    return () => {
      document.removeEventListener("pointerdown", aoApertar);
      document.removeEventListener("visibilitychange", aoEsconder);
    };
  }, []);

  return null;
}
