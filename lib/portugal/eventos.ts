export const EVENTO_PORTUGAL = "modo-portugal";

export type Entrada = "palavra" | "coordenadas" | "delgado" | "konami";

export const ENTRADAS: { id: Entrada; dica: string }[] = [
  { id: "palavra", dica: "uma palavra bem portuguesa" },
  { id: "coordenadas", dica: "um ponto no mapa" },
  { id: "delgado", dica: "um sobrenome insistente" },
  { id: "konami", dica: "um código antigo" },
];

export type DetalhePortugal = { entrada: Entrada; x?: number; y?: number; siu?: boolean };

export function ativarPortugal(detalhe: DetalhePortugal) {
  window.dispatchEvent(new CustomEvent<DetalhePortugal>(EVENTO_PORTUGAL, { detail: detalhe }));
}
