import { DelgadoGatilho } from "@/components/portugal/Gatilhos";
import BracoRobotico from "@/components/robo/BracoRobotico";
import Relogio from "@/components/site/Relogio";
import { perfil } from "@/data/content";
import Image from "next/image";

function Letras({ texto, inicio }: { texto: string; inicio: number }) {
  return (
    <span className="nome-linha" aria-hidden="true">
      {Array.from(texto).map((letra, i) => (
        <span key={i} className="nome-letra" style={{ "--i": inicio + i } as React.CSSProperties}>
          {letra}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  let cursor = 0;

  return (
    <section id="inicio" className="hero wrap">
      <div className="hero-texto">
        <p className="hero-sobretitulo">
          <span className="ponto-vivo" aria-hidden="true" />
          Back-end · Robótica · Automação
        </p>

        <h1 className="nome" aria-label={perfil.nomeCompleto}>
          {perfil.nome.map((parte) => {
            const inicio = cursor;
            cursor += parte.length;
            const letras = <Letras key={parte} texto={parte} inicio={inicio} />;
            return parte === "Delgado" ? <DelgadoGatilho key={parte}>{letras}</DelgadoGatilho> : letras;
          })}
        </h1>

        <div className="apresentacao">
          <div className="foto">
            <Image src={perfil.foto} alt={`Foto de ${perfil.nomeCompleto}`} width={240} height={240} priority />
          </div>
          <p className="resumo">{perfil.resumo}</p>
        </div>

        <dl className="ficha">
          <div>
            <dt>Agora</dt>
            <dd>
              {perfil.cargo}, {perfil.empresa}
            </dd>
          </div>
          <div>
            <dt>Base</dt>
            <dd>
              {perfil.cidade} · <Relogio />
            </dd>
          </div>
        </dl>

        <div className="hero-acoes">
          <a className="botao botao-cheio" href="#projetos">
            Ver projetos
            <span className="botao-seta" aria-hidden="true">↓</span>
          </a>
          <a className="botao" href={`https://github.com/${perfil.github}`} target="_blank" rel="noreferrer">
            GitHub
            <span className="botao-seta" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <BracoRobotico />
    </section>
  );
}
