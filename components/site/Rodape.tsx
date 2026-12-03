import { CoordenadasGatilho } from "@/components/portugal/Gatilhos";
import { links, perfil } from "@/data/content";

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="wrap">
        <div className="rodape-topo" data-revelar>
          <p className="rodape-chamada">
            Bora construir algo <em>que mexa</em> no mundo real?
          </p>
          <ul className="rodape-links">
            {links.map((l) => (
              <li key={l.nome}>
                <a href={l.url} target="_blank" rel="noreferrer">
                  <span>{l.nome}</span>
                  <span className="rodape-handle">{l.handle}</span>
                  <span className="botao-seta" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="rodape-base">
          <p>
            © {new Date().getFullYear()} {perfil.nomeCompleto}
          </p>
          <CoordenadasGatilho />
          <a className="rodape-topo-link" href="#inicio">
            Voltar ao topo <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
