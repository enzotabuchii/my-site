"use client";

import {
  ALCANCE,
  ALTURA,
  BASE,
  ELO_1,
  ELO_2,
  LARGURA,
  LIMITE_MESA,
  graus,
  lissajous,
  resolver,
  type Pose,
} from "@/lib/robo/cinematica";
import { pontoNoContorno } from "@/lib/robo/contorno-portugal";
import { atualizarServo, pararServo } from "@/lib/som/sintetizador";
import { useEffect, useRef } from "react";

const RASTRO = 48;
const RASTRO_PORTUGAL = 560;
const OCIOSO_MS = 2600;

type Modo = "manual" | "auto" | "portugal";

const ROTULO_MODO: Record<Modo, string> = {
  manual: "Manual",
  auto: "Auto",
  portugal: "A desenhar Portugal",
};

export default function BracoRobotico() {
  const svgRef = useRef<SVGSVGElement>(null);
  const elo1 = useRef<SVGGElement>(null);
  const elo2 = useRef<SVGGElement>(null);
  const garra = useRef<SVGGElement>(null);
  const rastro = useRef<SVGPolylineElement>(null);
  const mira = useRef<SVGGElement>(null);
  const leitura = useRef<HTMLParagraphElement>(null);
  const status = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const raiz = document.documentElement;
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alvo = { x: 470, y: 150 };
    const atual = { x: 470, y: 150 };
    const pontos: [number, number][] = [];
    let ultimoMovimento = -Infinity;
    let modoAtual: Modo | null = null;
    let raf = 0;
    let visivel = true;
    let anterior: Pose | null = null;

    const paraSvg = (clientX: number, clientY: number) => {
      const m = svg.getScreenCTM();
      if (!m) return null;
      const p = new DOMPoint(clientX, clientY).matrixTransform(m.inverse());
      return { x: p.x, y: p.y };
    };

    const mover = (e: PointerEvent) => {
      const p = paraSvg(e.clientX, e.clientY);
      if (!p) return;
      alvo.x = p.x;
      alvo.y = p.y;
      ultimoMovimento = performance.now();
    };

    const definirModo = (modo: Modo) => {
      if (modo === modoAtual) return;
      modoAtual = modo;
      svg.dataset.modo = modo;
      if (status.current) status.current.textContent = ROTULO_MODO[modo];
    };

    const desenhar = (pose: Pose, limiteRastro: number) => {
      const a1 = graus(pose.q1);
      const a2 = graus(pose.q1 + pose.q2);
      elo1.current?.setAttribute("transform", `translate(${BASE.x} ${BASE.y}) rotate(${a1})`);
      elo2.current?.setAttribute("transform", `translate(${pose.cotoveloX} ${pose.cotoveloY}) rotate(${a2})`);
      garra.current?.setAttribute("transform", `translate(${pose.pontaX} ${pose.pontaY}) rotate(${a2})`);
      mira.current?.setAttribute("transform", `translate(${alvo.x} ${Math.min(alvo.y, LIMITE_MESA)})`);

      if (!reduzir) {
        pontos.push([pose.pontaX, pose.pontaY]);
        while (pontos.length > limiteRastro) pontos.shift();
        rastro.current?.setAttribute("points", pontos.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" "));
      }

      if (leitura.current) {
        leitura.current.textContent = `J1 ${String(-a1).padStart(4)}°  J2 ${String(-graus(pose.q2)).padStart(4)}°  alcance ${String(Math.round(pose.alcance * 100)).padStart(3)}%`;
      }
    };

    const quadro = (t: number) => {
      raf = requestAnimationFrame(quadro);
      if (!visivel) return;

      const portugal = raiz.hasAttribute("data-pt");
      const ocioso = t - ultimoMovimento > OCIOSO_MS;

      if (ocioso) {
        const p = portugal ? pontoNoContorno(t) : lissajous(t);
        alvo.x = p.x;
        alvo.y = p.y;
      }
      definirModo(!ocioso ? "manual" : portugal ? "portugal" : "auto");

      const suavidade = ocioso && portugal ? 0.35 : 0.14;
      atual.x += (alvo.x - atual.x) * suavidade;
      atual.y += (alvo.y - atual.y) * suavidade;
      const pose = resolver(atual.x, atual.y);
      desenhar(pose, portugal ? RASTRO_PORTUGAL : RASTRO);

      // O servo só zune quando é a pessoa que conduz o braço; no modo automático ele fica quieto.
      const giro = anterior ? Math.abs(pose.q1 - anterior.q1) + Math.abs(pose.q2 - anterior.q2) : 0;
      atualizarServo(ocioso ? 0 : giro);
      anterior = pose;
    };

    const observador = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      if (!visivel) pararServo();
    });
    observador.observe(svg);

    if (reduzir) {
      const direto = (e: PointerEvent) => {
        mover(e);
        desenhar(resolver(alvo.x, alvo.y), RASTRO);
      };
      definirModo("manual");
      desenhar(resolver(alvo.x, alvo.y), RASTRO);
      svg.addEventListener("pointermove", direto);
      svg.addEventListener("pointerdown", direto);
      return () => {
        svg.removeEventListener("pointermove", direto);
        svg.removeEventListener("pointerdown", direto);
        observador.disconnect();
      };
    }

    const entrar = () => svg.classList.add("ativo");
    const sair = () => {
      ultimoMovimento = -Infinity;
      svg.classList.remove("ativo");
    };
    svg.addEventListener("pointermove", mover);
    svg.addEventListener("pointerdown", mover);
    svg.addEventListener("pointerenter", entrar);
    svg.addEventListener("pointerleave", sair);
    raf = requestAnimationFrame(quadro);

    return () => {
      cancelAnimationFrame(raf);
      pararServo();
      svg.removeEventListener("pointermove", mover);
      svg.removeEventListener("pointerdown", mover);
      svg.removeEventListener("pointerenter", entrar);
      svg.removeEventListener("pointerleave", sair);
      observador.disconnect();
    };
  }, []);

  return (
    <figure className="braco">
      <div className="braco-moldura">
        <div className="braco-barra" aria-hidden="true">
          <span className="braco-id">ARM-02 · 2 GDL · cinemática inversa</span>
          <span className="braco-status">
            <span className="braco-led" />
            <span ref={status}>Auto</span>
          </span>
        </div>

        <svg
          ref={svgRef}
          viewBox={`0 0 ${LARGURA} ${ALTURA}`}
          role="img"
          aria-label="Braço robótico de dois eixos que segue o cursor"
        >
          <defs>
            <pattern id="braco-grade" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" className="braco-grade-linha" />
            </pattern>
            <radialGradient id="braco-brilho" cx="50%" cy="85%" r="70%">
              <stop offset="0%" className="braco-brilho-centro" />
              <stop offset="100%" className="braco-brilho-borda" />
            </radialGradient>
          </defs>

          <rect width={LARGURA} height={ALTURA} fill="url(#braco-grade)" />
          <rect width={LARGURA} height={ALTURA} fill="url(#braco-brilho)" />

          <path
            className="braco-envelope"
            d={`M ${BASE.x - ALCANCE} ${BASE.y} A ${ALCANCE} ${ALCANCE} 0 0 1 ${BASE.x + ALCANCE} ${BASE.y}`}
          />
          <line className="braco-chao" x1="0" y1={BASE.y + 26} x2={LARGURA} y2={BASE.y + 26} />
          {Array.from({ length: 17 }, (_, i) => (
            <line
              key={i}
              className="braco-marca"
              x1={i * 40}
              y1={BASE.y + 26}
              x2={i * 40}
              y2={BASE.y + (i % 4 === 0 ? 38 : 32)}
            />
          ))}

          <polyline ref={rastro} className="braco-rastro" points="" />

          <g ref={mira} className="braco-mira">
            <circle r="12" />
            <line x1="-18" y1="0" x2="-6" y2="0" />
            <line x1="6" y1="0" x2="18" y2="0" />
            <line x1="0" y1="-18" x2="0" y2="-6" />
            <line x1="0" y1="6" x2="0" y2="18" />
          </g>

          <rect className="braco-base" x={BASE.x - 58} y={BASE.y + 4} width="116" height="22" rx="4" />
          <path
            className="braco-base"
            d={`M ${BASE.x - 36} ${BASE.y + 6} L ${BASE.x - 24} ${BASE.y - 18} L ${BASE.x + 24} ${BASE.y - 18} L ${BASE.x + 36} ${BASE.y + 6} Z`}
          />
          <rect className="braco-faixa" x={BASE.x - 50} y={BASE.y + 12} width="100" height="6" rx="1" />

          <g ref={elo1}>
            <line className="braco-elo" x1="0" y1="0" x2={ELO_1} y2="0" />
            <line className="braco-nucleo" x1="16" y1="0" x2={ELO_1 - 16} y2="0" />
          </g>
          <g ref={elo2}>
            <line className="braco-elo braco-elo-fino" x1="0" y1="0" x2={ELO_2} y2="0" />
            <line className="braco-nucleo" x1="14" y1="0" x2={ELO_2 - 14} y2="0" />
            <circle className="braco-junta" cx="0" cy="0" r="15" />
            <circle className="braco-pino" cx="0" cy="0" r="4" />
          </g>
          <circle className="braco-junta" cx={BASE.x} cy={BASE.y} r="19" />
          <circle className="braco-pino" cx={BASE.x} cy={BASE.y} r="5" />

          <g ref={garra}>
            <circle className="braco-junta" cx="0" cy="0" r="11" />
            <path className="braco-pinca" d="M 6 -12 L 26 -14 L 32 -6" />
            <path className="braco-pinca" d="M 6 12 L 26 14 L 32 6" />
            <g className="nata" transform="translate(30 0)">
              <ellipse cx="0" cy="0" rx="13" ry="9" className="nata-massa" />
              <ellipse cx="0" cy="-1" rx="9" ry="6" className="nata-creme" />
              <circle cx="-3" cy="-2" r="1.8" className="nata-queimado" />
              <circle cx="3" cy="1" r="1.4" className="nata-queimado" />
              <circle cx="1" cy="-3.5" r="1" className="nata-queimado" />
            </g>
          </g>
        </svg>

        <span className="braco-canto braco-canto-1" aria-hidden="true" />
        <span className="braco-canto braco-canto-2" aria-hidden="true" />
        <span className="braco-canto braco-canto-3" aria-hidden="true" />
        <span className="braco-canto braco-canto-4" aria-hidden="true" />
      </div>

      <figcaption>
        <p ref={leitura} className="braco-leitura" aria-hidden="true">
          J1    0°  J2    0°  alcance   0%
        </p>
        <p className="braco-dica">
          <span className="dica-mouse">Passe o cursor dentro do quadro. O braço vai atrás.</span>
          <span className="dica-toque">Toque dentro do quadro. O braço vai até lá.</span>
        </p>
      </figcaption>
    </figure>
  );
}
