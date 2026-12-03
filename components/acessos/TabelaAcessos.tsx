"use client";

import Detalhe from "@/components/acessos/Detalhe";
import SeloTipo from "@/components/acessos/SeloTipo";
import { useAcessos } from "@/components/acessos/useAcessos";
import { dataHora, recortar } from "@/lib/acessos/formato";
import { useDeferredValue, useMemo, useState } from "react";

export default function TabelaAcessos() {
  const { eventos, carregando, erro, carregar } = useAcessos(1000);
  const [filtro, setFiltro] = useState("");
  const termo = useDeferredValue(filtro.trim().toLowerCase());

  const filtrados = useMemo(() => {
    if (!termo) return eventos;
    return eventos.filter((e) =>
      [e.path, e.tipo, e.alvo?.texto, e.alvo?.href, e.alvo?.seletor, e.fp].some((v) => v?.toLowerCase().includes(termo))
    );
  }, [eventos, termo]);

  return (
    <div className="admin-pilha">
      <header className="admin-cabeca">
        <div>
          <h1>Registros</h1>
          <p className="admin-suave">
            {filtrados.length.toLocaleString("pt-BR")} de {eventos.length.toLocaleString("pt-BR")} eventos
          </p>
        </div>
        <div className="admin-filtros">
          <input
            type="search"
            className="admin-input"
            placeholder="Filtrar por path, tipo, clique, fingerprint…"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />
          <button type="button" className="admin-botao" onClick={carregar}>
            Atualizar
          </button>
        </div>
      </header>

      {erro && (
        <p className="admin-erro" role="alert">
          {erro}
        </p>
      )}

      <div className="admin-cartao admin-tabela-caixa">
        <table className="admin-tabela">
          <thead>
            <tr>
              <th>Quando</th>
              <th>Tipo</th>
              <th>Path</th>
              <th>Origem</th>
              <th>Detalhes</th>
              <th>Fingerprint</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((e) => (
              <tr key={e.id}>
                <td className="admin-mono admin-nowrap">{dataHora(e.ts, true)}</td>
                <td>
                  <SeloTipo tipo={e.tipo} />
                </td>
                <td className="admin-mono">{recortar(e.path, 40)}</td>
                <td className="admin-mono admin-suave">{recortar(e.ref || "—", 36)}</td>
                <td>
                  <Detalhe evento={e} />
                </td>
                <td className="admin-mono admin-suave">{e.fp.slice(0, 8)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!carregando && filtrados.length === 0 && <p className="admin-vazio">Nenhum evento.</p>}
        {carregando && <p className="admin-vazio">Carregando…</p>}
      </div>
    </div>
  );
}
