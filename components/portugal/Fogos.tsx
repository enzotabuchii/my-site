"use client";

import { tocar } from "@/lib/som/sintetizador";
import { useEffect, useRef } from "react";

const CORES = ["#046a38", "#da291c", "#ffd100", "#ffffff", "#1f9d55"];
const GRAVIDADE = 0.06;
const ATRITO = 0.985;

type Particula = { x: number; y: number; vx: number; vy: number; vida: number; cor: string; tamanho: number };

export default function Fogos({ origem }: { origem: { x: number; y: number } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const largura = document.documentElement.clientWidth;
    const altura = window.innerHeight;
    canvas.width = largura * dpr;
    canvas.height = altura * dpr;
    ctx.scale(dpr, dpr);

    const particulas: Particula[] = [];
    const explodir = (x: number, y: number, quantidade: number, forca: number) => {
      tocar("estouro");
      for (let i = 0; i < quantidade; i++) {
        const angulo = (Math.PI * 2 * i) / quantidade + Math.random() * 0.2;
        const velocidade = forca * (0.4 + Math.random() * 0.6);
        particulas.push({
          x,
          y,
          vx: Math.cos(angulo) * velocidade,
          vy: Math.sin(angulo) * velocidade,
          vida: 1,
          cor: CORES[Math.floor(Math.random() * CORES.length)],
          tamanho: 1.5 + Math.random() * 2.5,
        });
      }
    };

    explodir(origem.x, origem.y, 90, 9);
    const agendados = [
      { ms: 350, x: largura * 0.2, y: altura * 0.3 },
      { ms: 650, x: largura * 0.8, y: altura * 0.25 },
      { ms: 950, x: largura * 0.5, y: altura * 0.18 },
      { ms: 1300, x: largura * 0.33, y: altura * 0.42 },
      { ms: 1550, x: largura * 0.68, y: altura * 0.4 },
    ].map((f) => setTimeout(() => explodir(f.x, f.y, 70, 6.5), f.ms));

    let raf = 0;
    const quadro = () => {
      ctx.clearRect(0, 0, largura, altura);
      for (let i = particulas.length - 1; i >= 0; i--) {
        const p = particulas[i];
        p.vx *= ATRITO;
        p.vy = p.vy * ATRITO + GRAVIDADE;
        p.x += p.vx;
        p.y += p.vy;
        p.vida -= 0.011;
        if (p.vida <= 0) {
          particulas.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.vida;
        ctx.fillStyle = p.cor;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.tamanho * (0.5 + p.vida / 2), 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(quadro);
    };
    raf = requestAnimationFrame(quadro);

    return () => {
      cancelAnimationFrame(raf);
      agendados.forEach(clearTimeout);
    };
  }, [origem]);

  return <canvas ref={canvasRef} className="fogos" aria-hidden="true" />;
}
