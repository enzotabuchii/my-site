"use client";

import { estacoes } from "@/data/content";
import { EVENTO_RADIO } from "@/lib/radio/eventos";
import { useEffect, useRef, useState } from "react";

const CHAVE_ESTACAO = "radio:estacao";

const urlDoPlayer = (playlist: string) => `https://open.spotify.com/embed/playlist/${playlist}?utm_source=generator`;

// O player do Spotify só é carregado quando a pessoa abre a rádio pela primeira vez.
// Depois disso ele fica montado (só escondido), para a música não parar ao fechar o painel.
export default function Radio() {
  const [aberto, setAberto] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [estacaoId, setEstacaoId] = useState(estacoes[0].id);
  const painel = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  const estacao = estacoes.find((e) => e.id === estacaoId) ?? estacoes[0];

  useEffect(() => {
    try {
      const salva = localStorage.getItem(CHAVE_ESTACAO);
      if (salva && estacoes.some((e) => e.id === salva)) setEstacaoId(salva);
    } catch {}
  }, []);

  useEffect(() => {
    const aoPedir = (e: Event) => {
      const pedida = (e as CustomEvent<{ estacao?: string }>).detail?.estacao;
      if (pedida && estacoes.some((x) => x.id === pedida)) trocar(pedida);
      abrir();
    };
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key === "Escape" && painel.current?.contains(document.activeElement)) {
        setAberto(false);
        botao.current?.focus();
      }
    };
    window.addEventListener(EVENTO_RADIO, aoPedir);
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener(EVENTO_RADIO, aoPedir);
      window.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  useEffect(() => {
    if (aberto) painel.current?.querySelector<HTMLElement>("[aria-pressed='true']")?.focus({ preventScroll: true });
  }, [aberto]);

  function abrir() {
    setCarregado(true);
    setAberto(true);
  }

  function trocar(id: string) {
    setEstacaoId(id);
    try {
      localStorage.setItem(CHAVE_ESTACAO, id);
    } catch {}
  }

  return (
    <div className="radio" data-aberto={aberto || undefined}>
      <section
        ref={painel}
        id="radio-painel"
        className="radio-painel"
        aria-label="Rádio"
        inert={!aberto}
      >
        <header className="radio-cabeca">
          <div>
            <p className="radio-titulo">Rádio Tabuchi</p>
            <p className="radio-sub">Escolha a estação e dê o play.</p>
          </div>
          <button type="button" className="radio-fechar" onClick={() => setAberto(false)} aria-label="Fechar a rádio">
            ×
          </button>
        </header>

        <div className="radio-estacoes" role="group" aria-label="Estações">
          {estacoes.map((e) => (
            <button
              key={e.id}
              type="button"
              className="radio-estacao"
              aria-pressed={e.id === estacao.id}
              data-acesso={`radio:${e.id}`}
              onClick={() => trocar(e.id)}
            >
              <span aria-hidden="true">{e.bandeira}</span>
              {e.nome}
            </button>
          ))}
        </div>
        <p className="radio-descricao">{estacao.descricao}</p>

        <div className="radio-player">
          {carregado && (
            <iframe
              key={estacao.playlist}
              title={`Playlist ${estacao.nome} no Spotify`}
              src={urlDoPlayer(estacao.playlist)}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          )}
        </div>
        <p className="radio-nota">
          Player do Spotify. Sem login, ele toca trechos de 30 segundos; logado, toca as músicas inteiras.
        </p>
      </section>

      <button
        ref={botao}
        type="button"
        className="radio-botao"
        aria-expanded={aberto}
        aria-controls="radio-painel"
        data-acesso={aberto ? "radio:fechar" : "radio:abrir"}
        onClick={() => (aberto ? setAberto(false) : abrir())}
      >
        <span className="radio-eq" data-tocando={carregado || undefined} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
        <span className="radio-rotulo">
          Rádio
          {carregado && <span className="radio-agora">{estacao.nome}</span>}
        </span>
      </button>
    </div>
  );
}
