"use client";

import { perfil } from "@/data/content";
import { ativarPortugal } from "@/lib/portugal/eventos";
import { useRef, useState } from "react";

const CLIQUES_NECESSARIOS = 7;
const JANELA_MS = 3000;

export function DelgadoGatilho({ children }: { children: React.ReactNode }) {
  const [cliques, setCliques] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const aoClicar = (e: React.MouseEvent) => {
    clearTimeout(timer.current);
    const total = cliques + 1;
    if (total >= CLIQUES_NECESSARIOS) {
      setCliques(0);
      ativarPortugal({ entrada: "delgado", x: e.clientX, y: e.clientY });
      return;
    }
    setCliques(total);
    timer.current = setTimeout(() => setCliques(0), JANELA_MS);
  };

  return (
    <span
      className="delgado"
      onClick={aoClicar}
      data-cliques={cliques || undefined}
      style={{ "--progresso": cliques / CLIQUES_NECESSARIOS } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

export function CoordenadasGatilho() {
  return (
    <button
      type="button"
      className="coords"
      onClick={(e) => ativarPortugal({ entrada: "coordenadas", x: e.clientX, y: e.clientY })}
      aria-label="32 graus e 42 minutos norte, 17 graus e 8 minutos oeste"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15Z" />
        <circle cx="8" cy="6.5" r="1.8" />
      </svg>
      {perfil.coordenadas}
    </button>
  );
}
