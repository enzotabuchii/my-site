"use client";

import { quiz } from "@/data/content";
import { ativarPortugal } from "@/lib/portugal/eventos";
import { tocar } from "@/lib/som/sintetizador";
import { useEffect, useRef, useState } from "react";

const CHAVE_RECORDE = "quiz:recorde";
const LETRAS = ["A", "B", "C", "D", "E", "F"];
const TOTAL = quiz.length;

type Etapa = "inicio" | "jogando" | "fim";
type Rodada = { ordem: number[][]; respostas: (number | null)[] };

function embaralhar<T>(lista: T[]): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function veredito(pontos: number) {
  if (pontos === TOTAL) return "Gabaritou. Você leu tudo, até o rodapé.";
  if (pontos >= TOTAL - 2) return "Quase lá. Mais uma rolada pela página e o gabarito sai.";
  if (pontos >= Math.ceil(TOTAL / 2) - 1) return "Passou os olhos. O braço robótico deve ter distraído.";
  return "Hmm. Que tal rolar a página de novo, com calma?";
}

function lerRecorde(): number | null {
  try {
    const valor = localStorage.getItem(CHAVE_RECORDE);
    return valor === null ? null : Number(valor);
  } catch {
    return null;
  }
}

export default function Quiz() {
  const [etapa, setEtapa] = useState<Etapa>("inicio");
  const [atual, setAtual] = useState(0);
  const [rodada, setRodada] = useState<Rodada>({ ordem: [], respostas: [] });
  const [recorde, setRecorde] = useState<number | null>(null);
  const [novoRecorde, setNovoRecorde] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const proxima = useRef<HTMLButtonElement>(null);

  useEffect(() => setRecorde(lerRecorde()), []);

  const respondida = rodada.respostas[atual] ?? null;
  const pontos = rodada.respostas.filter((r) => r === 0).length;

  useEffect(() => {
    if (etapa !== "inicio") titulo.current?.focus({ preventScroll: true });
  }, [etapa, atual]);

  useEffect(() => {
    if (respondida !== null) proxima.current?.focus({ preventScroll: true });
  }, [respondida]);

  const comecar = () => {
    setRodada({
      ordem: quiz.map((q) => embaralhar(q.opcoes.map((_, i) => i))),
      respostas: quiz.map(() => null),
    });
    setAtual(0);
    setNovoRecorde(false);
    setEtapa("jogando");
  };

  const responder = (opcao: number) => {
    if (respondida !== null) return;
    tocar(opcao === 0 ? "acerto" : "erro");
    setRodada((r) => ({ ...r, respostas: r.respostas.map((v, i) => (i === atual ? opcao : v)) }));
  };

  const avancar = () => {
    if (atual < TOTAL - 1) {
      setAtual((a) => a + 1);
      return;
    }
    const melhor = recorde === null || pontos > recorde;
    if (melhor) {
      try {
        localStorage.setItem(CHAVE_RECORDE, String(pontos));
      } catch {}
      setRecorde(pontos);
    }
    setNovoRecorde(melhor && recorde !== null);
    tocar(pontos === TOTAL ? "perfeito" : "fim");
    setEtapa("fim");
  };

  if (etapa === "inicio") {
    return (
      <div className="quiz quiz-inicio" data-revelar>
        <div className="quiz-inicio-texto">
          <p className="quiz-rotulo">{TOTAL} perguntas · tudo o que precisa está nesta página</p>
          <h3 className="quiz-chamada">Quanto você prestou atenção?</h3>
          <p className="quiz-apoio">Responda sem colar. Quem gabarita leva um prêmio.</p>
        </div>
        <div className="quiz-inicio-acoes">
          <button type="button" className="botao botao-cheio" onClick={comecar} data-acesso="quiz:comecar">
            Começar
            <span className="botao-seta" aria-hidden="true">
              →
            </span>
          </button>
          {recorde !== null && (
            <span className="quiz-recorde">
              Seu recorde: {recorde}/{TOTAL}
            </span>
          )}
        </div>
      </div>
    );
  }

  if (etapa === "fim") {
    const perfeito = pontos === TOTAL;
    return (
      <div className="quiz quiz-fim" data-perfeito={perfeito || undefined}>
        <p className="quiz-rotulo">Resultado</p>
        <h3 ref={titulo} tabIndex={-1} className="quiz-placar">
          <span className="quiz-placar-num">{pontos}</span>
          <span className="quiz-placar-total">/{TOTAL}</span>
        </h3>
        <p className="quiz-veredito">{veredito(pontos)}</p>
        {novoRecorde && <p className="quiz-novo-recorde">Novo recorde!</p>}

        <ol className="quiz-mapa" aria-label="Acertos por pergunta">
          {quiz.map((q, i) => {
            const certa = rodada.respostas[i] === 0;
            return (
              <li key={q.id} data-certa={certa || undefined} title={q.pergunta}>
                <span className="sr">
                  Pergunta {i + 1}: {certa ? "acertou" : "errou"}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="quiz-acoes">
          {perfeito && (
            <button
              type="button"
              className="botao botao-cheio quiz-premio"
              data-som-proprio
              data-acesso="quiz:premio"
              onClick={(e) => ativarPortugal({ entrada: "quiz", x: e.clientX, y: e.clientY })}
            >
              Abrir o prêmio
              <span className="botao-seta" aria-hidden="true">
                ✦
              </span>
            </button>
          )}
          <button type="button" className="botao" onClick={comecar} data-acesso="quiz:de-novo">
            Jogar de novo
            <span className="botao-seta" aria-hidden="true">
              ↻
            </span>
          </button>
        </div>
      </div>
    );
  }

  const q = quiz[atual];
  const ordem = rodada.ordem[atual];

  return (
    <div className="quiz" data-respondida={respondida !== null || undefined}>
      <div className="quiz-topo">
        <span className="quiz-rotulo">
          Pergunta {atual + 1}/{TOTAL}
        </span>
        <span className="quiz-pontos" aria-label={`${pontos} acertos até agora`}>
          {pontos} {pontos === 1 ? "acerto" : "acertos"}
        </span>
      </div>
      <div className="quiz-barra" aria-hidden="true">
        <span style={{ "--progresso": (atual + (respondida !== null ? 1 : 0)) / TOTAL } as React.CSSProperties} />
      </div>

      <h3 ref={titulo} tabIndex={-1} className="quiz-pergunta" key={q.id}>
        {q.pergunta}
      </h3>

      <ul className="quiz-opcoes" key={`o-${q.id}`}>
        {ordem.map((opcao, i) => {
          const escolhida = respondida === opcao;
          const estado = respondida === null ? undefined : opcao === 0 ? "certa" : escolhida ? "errada" : "neutra";
          return (
            <li key={opcao} style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                className="quiz-opcao"
                data-som-proprio
                data-estado={estado}
                data-acesso={`quiz:${q.id}:${opcao === 0 ? "certa" : "errada"}`}
                aria-disabled={respondida !== null || undefined}
                onClick={() => responder(opcao)}
              >
                <span className="quiz-letra" aria-hidden="true">
                  {LETRAS[i]}
                </span>
                <span>{q.opcoes[opcao]}</span>
                {estado === "certa" && (
                  <span className="quiz-marca">
                    <span aria-hidden="true">✓</span>
                    <span className="sr">(resposta certa)</span>
                  </span>
                )}
                {estado === "errada" && (
                  <span className="quiz-marca">
                    <span aria-hidden="true">✕</span>
                    <span className="sr">(sua resposta, errada)</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="quiz-retorno" aria-live="polite">
        {respondida !== null && (
          <>
            <p className="quiz-resultado" data-certo={respondida === 0 || undefined}>
              <strong>{respondida === 0 ? "Isso!" : "Não foi dessa vez."}</strong> {q.explicacao}
            </p>
            <button ref={proxima} type="button" className="botao botao-cheio" onClick={avancar}>
              {atual < TOTAL - 1 ? "Próxima" : "Ver resultado"}
              <span className="botao-seta" aria-hidden="true">
                →
              </span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}
