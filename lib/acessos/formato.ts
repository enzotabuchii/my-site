import type { TipoAcesso } from "./tipos";

export const TIPOS: { tipo: TipoAcesso; rotulo: string }[] = [
  { tipo: "pageview", rotulo: "Pageview" },
  { tipo: "clique", rotulo: "Clique" },
  { tipo: "scroll", rotulo: "Scroll" },
  { tipo: "sair", rotulo: "Saída" },
];

export function rotuloTipo(tipo: string) {
  return TIPOS.find((t) => t.tipo === tipo)?.rotulo ?? tipo;
}

export function dataHora(iso: string, segundos = false) {
  return new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: segundos ? "medium" : "short",
  });
}

export function recortar(texto: string, max = 50) {
  return texto.length > max ? `${texto.slice(0, max)}…` : texto;
}
