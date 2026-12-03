const CHAVE_SESSAO = "acessos:sessao";
const CHAVE_INICIO = "acessos:inicio";
const ENDPOINT = "/api/acessos";

type Conexao = { type?: string; downlink?: number };

function hash(texto: string): string {
  let h = 5381;
  for (let i = 0; i < texto.length; i++) h = (h * 33) ^ texto.charCodeAt(i);
  return (h >>> 0).toString(16);
}

function impressaoDigital(): string {
  const nav = navigator;
  return hash(
    [
      nav.userAgent,
      nav.language,
      (nav.languages || []).join(","),
      `${screen.width}x${screen.height}x${screen.colorDepth}`,
      Intl.DateTimeFormat().resolvedOptions().timeZone,
      `${new Intl.NumberFormat().resolvedOptions().minimumSignificantDigits ?? ""}`,
      nav.platform,
      nav.cookieEnabled ? "1" : "0",
      nav.hardwareConcurrency ? String(nav.hardwareConcurrency) : "",
    ].join("|")
  );
}

function conexao() {
  const c = (navigator as Navigator & { connection?: Conexao }).connection;
  if (!c) return null;
  return { tipo: c.type || null, downlink: typeof c.downlink === "number" ? c.downlink : null };
}

function seletorDe(el: Element): string {
  const marcado = el.getAttribute("data-acesso");
  if (marcado) return marcado;
  if (el.id) return `#${el.id}`;
  const classes = Array.from(el.classList).filter((c) => !c.includes(":")).slice(0, 2);
  return `${el.tagName.toLowerCase()}${classes.length ? `.${classes.join(".")}` : ""}`;
}

function textoDe(el: Element, max = 60): string {
  const t = (el.textContent || "").trim().replace(/\s+/g, " ");
  return t.length > max ? `${t.slice(0, max)}…` : t;
}

function sessaoAtual() {
  const inicio = Number(sessionStorage.getItem(CHAVE_INICIO)) || Date.now();
  sessionStorage.setItem(CHAVE_INICIO, String(inicio));
  const sessao = sessionStorage.getItem(CHAVE_SESSAO) || hash(`${inicio}:${Math.random()}`);
  sessionStorage.setItem(CHAVE_SESSAO, sessao);
  return { inicio, sessao };
}

function evento(tipo: string, extra: Record<string, unknown> = {}) {
  const ts = new Date().toISOString();
  return {
    ts,
    dataLocal: new Date(ts).toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      dateStyle: "short",
      timeStyle: "short",
    }),
    tipo,
    path: window.location.pathname,
    ref: document.referrer || null,
    title: document.title,
    fp: impressaoDigital(),
    tela: { w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio || 1 },
    nav: { lingua: navigator.language, plataforma: navigator.platform, cookies: navigator.cookieEnabled },
    conesao: conexao(),
    sessao: sessaoAtual().sessao,
    ...extra,
  };
}

function enviar(corpo: object, viaBeacon = false) {
  try {
    const payload = JSON.stringify(corpo);
    if (viaBeacon && navigator.sendBeacon) {
      navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: "application/json" }));
      return;
    }
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {}
}

export function registrarPageview() {
  enviar(evento("pageview"));
}

export function registrarClique(e: MouseEvent) {
  const alvo = e.target instanceof Element ? e.target : null;
  if (!alvo) return;
  const r = alvo.getBoundingClientRect();
  enviar(
    evento("clique", {
      alvo: {
        seletor: seletorDe(alvo),
        texto: textoDe(alvo),
        href: alvo.closest("a")?.href || null,
        tag: alvo.tagName.toLowerCase(),
      },
      coords: {
        x: Math.round(e.clientX),
        y: Math.round(e.clientY),
        rx: Math.round(e.clientX - r.left),
        ry: Math.round(e.clientY - r.top),
      },
    })
  );
}

export function registrarSaida(scrollMax: number) {
  const { inicio } = sessaoAtual();
  enviar(
    evento("sair", {
      duracao: Math.round((Date.now() - inicio) / 1000),
      scrollPct: scrollMax,
    }),
    true
  );
}
