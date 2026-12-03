import Secao from "@/components/site/Secao";
import { carreira } from "@/data/content";

export default function Trajetoria() {
  return (
    <Secao id="trajetoria" numero={3} titulo="Trajetória">
      <ol className="linha" data-revelar>
        {carreira.map((etapa, i) => (
          <li key={etapa.titulo} style={{ "--i": i } as React.CSSProperties}>
            <span className="linha-quando">{etapa.quando}</span>
            <div className="linha-cartao">
              <h3>{etapa.titulo}</h3>
              <p className="linha-onde">{etapa.onde}</p>
              <p>{etapa.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Secao>
  );
}
