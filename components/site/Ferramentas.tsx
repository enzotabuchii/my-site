import Secao from "@/components/site/Secao";
import { stack } from "@/data/content";

export default function Ferramentas() {
  return (
    <Secao id="ferramentas" numero={2} titulo="Ferramentas" subtitulo="O que uso no dia a dia e nos projetos.">
      <ul className="stack">
        {stack.map((grupo, i) => (
          <li key={grupo.grupo} className="stack-grupo" data-revelar style={{ "--i": i } as React.CSSProperties}>
            <h3>
              <span className="stack-indice">{String(i + 1).padStart(2, "0")}</span>
              {grupo.grupo}
            </h3>
            <ul className="chips">
              {grupo.itens.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
