import { recortar } from "@/lib/acessos/formato";
import type { Acesso } from "@/lib/acessos/tipos";

export default function Detalhe({ evento: e }: { evento: Acesso }) {
  if (e.tipo === "clique" && e.alvo) {
    return (
      <>
        <code>{e.alvo.tag}</code> {recortar(e.alvo.texto, 40)}
        {e.alvo.href && (
          <a className="admin-link" href={e.alvo.href} target="_blank" rel="noreferrer">
            {recortar(e.alvo.href, 36)}
          </a>
        )}
        {e.coords && (
          <span className="admin-suave">
            {" "}
            @({e.coords.x},{e.coords.y})
          </span>
        )}
      </>
    );
  }
  if (e.tipo === "pageview") return <>Carregou a página</>;
  if (e.tipo === "scroll") return <>Scroll até {e.pct ?? 0}%</>;
  if (e.tipo === "sair") return <>Ficou {e.duracao ?? 0}s · rolou {e.scrollPct ?? 0}%</>;
  return null;
}
