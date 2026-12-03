import Secao from "@/components/site/Secao";
import { sobre } from "@/data/content";

export default function Sobre() {
  return (
    <Secao id="sobre" numero={1} titulo="Sobre">
      <div className="prosa">
        {sobre.map((paragrafo, i) => (
          <p key={paragrafo.slice(0, 24)} data-revelar style={{ "--i": i } as React.CSSProperties}>
            {paragrafo}
          </p>
        ))}
        <p className="pt-only">
          E, para quem chegou até aqui pelo caminho certo: também tenho cidadania portuguesa. Um pé em cada
          lado do Atlântico.
        </p>
      </div>
    </Secao>
  );
}
