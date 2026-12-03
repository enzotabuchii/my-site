"use client";

import { registrarClique, registrarPageview, registrarSaida } from "@/lib/acessos/rastreador";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function Rastreador() {
  const pathname = usePathname();
  const ultimoPath = useRef<string | null>(null);

  useEffect(() => {
    if (ultimoPath.current === pathname) return;
    ultimoPath.current = pathname;
    registrarPageview();
  }, [pathname]);

  useEffect(() => {
    let scrollMax = 0;
    let saiu = false;

    const aoRolar = () => {
      const pct = Math.round(((window.scrollY + window.innerHeight) / document.body.scrollHeight) * 100);
      scrollMax = Math.max(scrollMax, Math.min(pct, 100));
    };
    const aoSair = () => {
      if (saiu) return;
      saiu = true;
      registrarSaida(scrollMax);
    };

    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("click", registrarClique);
    window.addEventListener("pagehide", aoSair);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("click", registrarClique);
      window.removeEventListener("pagehide", aoSair);
    };
  }, []);

  return null;
}
