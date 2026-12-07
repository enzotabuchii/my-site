"use client";

import BotaoSom from "@/components/som/BotaoSom";
import { useEffect, useState } from "react";

const SECOES = [
  { id: "sobre", rotulo: "Sobre" },
  { id: "ferramentas", rotulo: "Ferramentas" },
  { id: "trajetoria", rotulo: "Trajetória" },
  { id: "projetos", rotulo: "Projetos" },
  { id: "quiz", rotulo: "Quiz" },
];

export default function Cabecalho() {
  const [ativa, setAtiva] = useState<string | null>(null);
  const [rolado, setRolado] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 12);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setAtiva(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    for (const { id } of SECOES) {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    }
    const inicio = document.getElementById("inicio");
    if (inicio) observador.observe(inicio);

    return () => {
      window.removeEventListener("scroll", aoRolar);
      observador.disconnect();
    };
  }, []);

  return (
    <header className="topo" data-rolado={rolado || undefined}>
      <div className="wrap topo-interno">
        <a className="marca" href="#inicio" aria-label="Tabuchi, voltar ao início">
          <svg className="marca-icone" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M7 25 L14 13 L25 9" />
            <circle cx="14" cy="13" r="3.2" />
            <circle cx="7" cy="25" r="3.2" />
          </svg>
          <span>Tabuchi</span>
        </a>
        <div className="topo-direita">
          <nav aria-label="Seções">
            {SECOES.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} aria-current={ativa === s.id ? "true" : undefined}>
                <span className="topo-num">0{i + 1}</span>
                {s.rotulo}
              </a>
            ))}
          </nav>
          <BotaoSom />
        </div>
      </div>
      <div className="topo-progresso" aria-hidden="true" />
    </header>
  );
}
