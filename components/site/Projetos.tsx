import Secao from "@/components/site/Secao";
import { projetos } from "@/data/content";
import { tempoRelativo, type Repo } from "@/lib/github";

const CORES_LINGUAGEM: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#e8c400",
  Python: "#3572a5",
  Java: "#b07219",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  CSS: "#663399",
  "Jupyter Notebook": "#da5b0b",
};

export default function Projetos({ repos }: { repos: Repo[] }) {
  return (
    <Secao id="projetos" numero={4} titulo="Projetos" subtitulo="Coisas que construí, liderei ou estudei a fundo.">
      <ul className="projetos">
        {projetos.map((p, i) => (
          <li key={p.nome} data-revelar style={{ "--i": i } as React.CSSProperties}>
            <a className="projeto" href={p.url} target="_blank" rel="noreferrer">
              <span className="projeto-num">P/{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.nome}</h3>
              <p className="projeto-papel">{p.papel}</p>
              <p className="projeto-texto">{p.texto}</p>
              <ul className="chips projeto-tags">
                {p.tags.map((tag) => (
                  <li key={tag} className="chip chip-acento">
                    {tag}
                  </li>
                ))}
              </ul>
              <span className="projeto-seta" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className="repos-cabeca" data-revelar>
        <h3>Mexido recentemente no GitHub</h3>
        <span className="repos-nota">atualiza a cada hora</span>
      </div>
      <ul className="repos">
        {repos.map((r, i) => (
          <li key={r.nome} data-revelar style={{ "--i": i } as React.CSSProperties}>
            <a href={r.url} target="_blank" rel="noreferrer">
              <span className="repo-nome">{r.nome}</span>
              {r.descricao && <span className="repo-descricao">{r.descricao}</span>}
              <span className="repo-meta">
                {r.linguagem && (
                  <span className="repo-linguagem">
                    <span
                      className="repo-cor"
                      style={{ background: CORES_LINGUAGEM[r.linguagem] ?? "var(--tinta-3)" }}
                      aria-hidden="true"
                    />
                    {r.linguagem}
                  </span>
                )}
                {r.atualizado && <span>{tempoRelativo(r.atualizado)}</span>}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
