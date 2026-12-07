"use client";

import { EVENTO_SOM, definirSom, somLigado } from "@/lib/som/sintetizador";
import { useSyncExternalStore } from "react";

function assinar(aoMudar: () => void) {
  window.addEventListener(EVENTO_SOM, aoMudar);
  window.addEventListener("storage", aoMudar);
  return () => {
    window.removeEventListener(EVENTO_SOM, aoMudar);
    window.removeEventListener("storage", aoMudar);
  };
}

export function useSom() {
  return useSyncExternalStore(assinar, somLigado, () => false);
}

export default function BotaoSom() {
  const ligado = useSom();

  return (
    <button
      type="button"
      className="som"
      data-som-proprio
      data-acesso={ligado ? "som:desligar" : "som:ligar"}
      aria-pressed={ligado}
      aria-label={ligado ? "Desligar o som" : "Ligar o som"}
      title={ligado ? "Desligar o som" : "Ligar o som"}
      onClick={() => definirSom(!ligado)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="som-alto" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
        <path className="som-onda som-onda-1" d="M15.5 9.2a4 4 0 0 1 0 5.6" />
        <path className="som-onda som-onda-2" d="M18 6.8a7.5 7.5 0 0 1 0 10.4" />
        <path className="som-mudo" d="M16 9.5l5 5M21 9.5l-5 5" />
      </svg>
      <span className="som-rotulo">{ligado ? "som on" : "som off"}</span>
    </button>
  );
}
