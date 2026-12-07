"use client";

import Abertura from "@/components/portugal/Abertura";
import Caravela from "@/components/portugal/Caravela";
import EsferaArmilar from "@/components/portugal/EsferaArmilar";
import Fogos from "@/components/portugal/Fogos";
import { curiosidadesPortugal } from "@/data/content";
import { ENTRADAS, EVENTO_PORTUGAL, type DetalhePortugal, type Entrada } from "@/lib/portugal/eventos";
import { abrirRadio } from "@/lib/radio/eventos";
import { tocar } from "@/lib/som/sintetizador";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

const PALAVRAS = ["portugal", "funchal", "saudade", "bacalhau", "nata", "siu"];
const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
const CHAVE_DESCOBERTAS = "pt:descobertas";
const DURACAO_ABERTURA = 2600;
const DURACAO_FOGOS = 4200;

const CONSOLE = `
          |    |
         )_)  )_)        Olá, curioso.
        )___))___)       Este site guarda um segredo.
       )____)____)\\
     _____|____|____\\__   Tenta uma palavra bem portuguesa,
     \\               /    ou clica 7 vezes no sobrenome certo.
  ^^^^^^^^^^^^^^^^^^^^^^^
`;

type Ponto = { x: number; y: number };

function lerDescobertas(): Entrada[] {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_DESCOBERTAS) || "[]");
  } catch {
    return [];
  }
}

function trocarTema(ligar: boolean, ponto: Ponto, atualizar: () => void) {
  const raiz = document.documentElement;
  const aplicar = () => {
    raiz.toggleAttribute("data-pt", ligar);
    flushSync(atualizar);
  };

  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduzir) {
    aplicar();
    return;
  }

  const raio = Math.hypot(Math.max(ponto.x, innerWidth - ponto.x), Math.max(ponto.y, innerHeight - ponto.y));
  const classe = ligar ? "vt-pt-entrar" : "vt-pt-sair";
  raiz.classList.add(classe);

  const transicao = document.startViewTransition(aplicar);
  transicao.ready
    .then(() => {
      const circulos = [`circle(0px at ${ponto.x}px ${ponto.y}px)`, `circle(${raio}px at ${ponto.x}px ${ponto.y}px)`];
      raiz.animate(
        { clipPath: ligar ? circulos : [...circulos].reverse() },
        {
          duration: ligar ? 950 : 650,
          easing: "cubic-bezier(0.7, 0, 0.25, 1)",
          pseudoElement: ligar ? "::view-transition-new(root)" : "::view-transition-old(root)",
        }
      );
    })
    .catch(() => {});
  transicao.finished.finally(() => raiz.classList.remove(classe));
}

export default function ModoPortugal() {
  const [ligado, setLigado] = useState(false);
  const [sessao, setSessao] = useState(0);
  const [origem, setOrigem] = useState<Ponto>({ x: 0, y: 0 });
  const [abertura, setAbertura] = useState(false);
  const [fogos, setFogos] = useState(false);
  const [siu, setSiu] = useState(false);
  const [indice, setIndice] = useState(0);
  const [descobertas, setDescobertas] = useState<Entrada[]>([]);
  const [recente, setRecente] = useState<Entrada | null>(null);
  const ligadoRef = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const ativar = useCallback(({ entrada, x, y, siu = false }: DetalhePortugal) => {
    const ponto = { x: x ?? innerWidth / 2, y: y ?? innerHeight / 2 };

    const anteriores = lerDescobertas();
    const nova = !anteriores.includes(entrada);
    const todas = nova ? [...anteriores, entrada] : anteriores;
    localStorage.setItem(CHAVE_DESCOBERTAS, JSON.stringify(todas));

    timers.current.forEach(clearTimeout);
    const atualizar = () => {
      setLigado(true);
      setSessao((s) => s + 1);
      setOrigem(ponto);
      setAbertura(true);
      setFogos(true);
      setSiu(siu);
      setDescobertas(todas);
      setRecente(nova ? entrada : null);
      setIndice(Math.floor(Math.random() * curiosidadesPortugal.length));
    };

    tocar(siu ? "siu" : "fanfarra");
    if (ligadoRef.current) atualizar();
    else trocarTema(true, ponto, atualizar);
    ligadoRef.current = true;

    timers.current = [
      setTimeout(() => setAbertura(false), DURACAO_ABERTURA),
      setTimeout(() => setFogos(false), DURACAO_FOGOS),
    ];
  }, []);

  const desligar = useCallback((ponto?: Ponto) => {
    if (!ligadoRef.current) return;
    ligadoRef.current = false;
    timers.current.forEach(clearTimeout);
    tocar("adeus");
    trocarTema(false, ponto ?? { x: innerWidth / 2, y: innerHeight / 2 }, () => {
      setLigado(false);
      setAbertura(false);
      setFogos(false);
    });
  }, []);

  useEffect(() => {
    console.log(`%c${CONSOLE}`, "color:#046a38;font-family:monospace;font-weight:700");
    setDescobertas(lerDescobertas());

    let buffer = "";
    let konami = 0;

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "Escape") return desligar();

      const tecla = e.key.toLowerCase();
      konami = tecla === KONAMI[konami] ? konami + 1 : tecla === KONAMI[0] ? (konami === 2 ? 2 : 1) : 0;
      if (konami === KONAMI.length) {
        konami = 0;
        return ativar({ entrada: "konami" });
      }

      if (tecla.length !== 1) return;
      buffer = (buffer + tecla).slice(-12);
      const palavra = PALAVRAS.find((p) => buffer.endsWith(p));
      if (palavra) {
        buffer = "";
        ativar({ entrada: "palavra", siu: palavra === "siu" });
      }
    };

    const aoEvento = (e: Event) => ativar((e as CustomEvent<DetalhePortugal>).detail);

    window.addEventListener("keydown", aoTeclar);
    window.addEventListener(EVENTO_PORTUGAL, aoEvento);
    return () => {
      window.removeEventListener("keydown", aoTeclar);
      window.removeEventListener(EVENTO_PORTUGAL, aoEvento);
      timers.current.forEach(clearTimeout);
      document.documentElement.removeAttribute("data-pt");
    };
  }, [ativar, desligar]);

  if (!ligado) return null;

  const total = curiosidadesPortugal.length;
  const faltando = ENTRADAS.find((e) => !descobertas.includes(e.id));

  return (
    <>
      {abertura && <Abertura key={`a${sessao}`} siu={siu} />}
      {fogos && <Fogos key={`f${sessao}`} origem={origem} />}
      <Caravela key={`c${sessao}`} />

      <aside className="pt-cartao" role="status" aria-label="Modo Portugal">
        <div className="pt-bandeira" aria-hidden="true" />
        <header className="pt-cabeca">
          <EsferaArmilar className="pt-esfera" />
          <div>
            <p className="pt-titulo">Olá, ó pá!</p>
            <p className="pt-subtitulo">Encontraste o modo Portugal.</p>
          </div>
          <button
            type="button"
            className="pt-fechar"
            onClick={(e) => desligar({ x: e.clientX, y: e.clientY })}
            aria-label="Voltar ao normal"
          >
            ×
          </button>
        </header>

        <div className="pt-curiosidade" key={indice}>
          <p className="pt-rotulo">
            Curiosidade {indice + 1}/{total}
          </p>
          <p>{curiosidadesPortugal[indice]}</p>
        </div>

        <div className="pt-acoes">
          <button
            type="button"
            className="pt-botao"
            onClick={() => setIndice((i) => (i - 1 + total) % total)}
            aria-label="Curiosidade anterior"
          >
            ←
          </button>
          <button type="button" className="pt-botao pt-botao-cheio" onClick={() => setIndice((i) => (i + 1) % total)}>
            Outra curiosidade →
          </button>
        </div>

        <button type="button" className="pt-musica" data-acesso="radio:arraial-pt" onClick={() => abrirRadio("arraial")}>
          <span aria-hidden="true">♪</span> Pôr o arraial a tocar
        </button>

        <footer className="pt-conquistas">
          <div className="pt-conquistas-linha">
            <span>Entradas secretas</span>
            <ol className="pt-pips">
              {ENTRADAS.map((e) => (
                <li
                  key={e.id}
                  title={descobertas.includes(e.id) ? e.dica : "???"}
                  data-achada={descobertas.includes(e.id) || undefined}
                  data-recente={recente === e.id || undefined}
                />
              ))}
            </ol>
            <span className="pt-contagem">
              {descobertas.length}/{ENTRADAS.length}
            </span>
          </div>
          <p className="pt-dica">
            {faltando ? (
              <>
                Pista: <em>{faltando.dica}</em>. <kbd>Esc</kbd> volta ao normal.
              </>
            ) : (
              <>Encontraste todas. Mereces um pastel de nata.</>
            )}
          </p>
        </footer>
      </aside>
    </>
  );
}
