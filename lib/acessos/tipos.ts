export type TipoAcesso = "pageview" | "clique" | "scroll" | "sair";

export type Acesso = {
  id: string;
  ts: string;
  dataLocal: string;
  tipo: TipoAcesso;
  path: string;
  ref: string | null;
  title: string;
  fp: string;
  tela: { w: number; h: number; dpr: number };
  nav: { lingua: string; plataforma: string; cookies: boolean };
  conesao: { tipo: string | null; downlink: number | null } | null;
  alvo?: { seletor: string; texto: string; href: string | null; tag: string };
  coords?: { x: number; y: number; rx: number; ry: number };
  pct?: number;
  duracao?: number;
  scrollPct?: number;
};
