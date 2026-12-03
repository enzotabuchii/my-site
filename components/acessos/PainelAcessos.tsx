"use client";

import Detalhe from "@/components/acessos/Detalhe";
import SeloTipo from "@/components/acessos/SeloTipo";
import { useAcessos } from "@/components/acessos/useAcessos";
import { TIPOS, dataHora } from "@/lib/acessos/formato";
import type { Acesso } from "@/lib/acessos/tipos";
import { useMemo, useState } from "react";

const FUSO = "America/Sao_Paulo";
const diaSP = new Intl.DateTimeFormat("en-CA", { timeZone: FUSO, year: "numeric", month: "2-digit", day: "2-digit" });
const horaSP = new Intl.DateTimeFormat("pt-BR", { timeZone: FUSO, hour: "2-digit", hourCycle: "h23" });
const numero = (n: number) => n.toLocaleString("pt-BR");

function contar<T extends string>(eventos: Acesso[], chave: (e: Acesso) => T) {
  const mapa = new Map<T, number>();
  for (const e of eventos) {
    const k = chave(e);
    mapa.set(k, (mapa.get(k) ?? 0) + 1);
  }
  return mapa;
}

export default function PainelAcessos() {
  const { eventos, carregando, erro, atualizadoEm } = useAcessos(2000, 10_000);
  const [dia, setDia] = useState("");

  const filtrados = useMemo(
    () => (dia ? eventos.filter((e) => diaSP.format(new Date(e.ts)) === dia) : eventos),
    [eventos, dia]
  );

  const indicadores = useMemo(() => {
    const saidas = filtrados.filter((e) => e.tipo === "sair" && typeof e.duracao === "number");
    const tempoMedio = saidas.length
      ? Math.round(saidas.reduce((soma, e) => soma + (e.duracao ?? 0), 0) / saidas.length)
      : 0;
    return [
      { rotulo: "Eventos", valor: numero(filtrados.length) },
      { rotulo: "Visitantes únicos", valor: numero(new Set(filtrados.map((e) => e.fp)).size) },
      { rotulo: "Pageviews", valor: numero(filtrados.filter((e) => e.tipo === "pageview").length) },
      { rotulo: "Cliques", valor: numero(filtrados.filter((e) => e.tipo === "clique").length) },
      { rotulo: "Tempo médio", valor: `${numero(tempoMedio)}s` },
    ];
  }, [filtrados]);

  const porHora = useMemo(() => {
    const mapa = contar(filtrados, (e) => horaSP.format(new Date(e.ts)).padStart(2, "0"));
    return Array.from({ length: 24 }, (_, h) => {
      const rotulo = String(h).padStart(2, "0");
      return { rotulo, valor: mapa.get(rotulo) ?? 0 };
    });
  }, [filtrados]);

  const porPagina = useMemo(
    () => [...contar(filtrados, (e) => e.path)].sort((a, b) => b[1] - a[1]).slice(0, 8),
    [filtrados]
  );

  const porTipo = useMemo(() => {
    const mapa = contar(filtrados, (e) => e.tipo);
    return TIPOS.map((t) => ({ ...t, valor: mapa.get(t.tipo) ?? 0 }));
  }, [filtrados]);

  const maxHora = Math.max(1, ...porHora.map((p) => p.valor));
  const maxPagina = Math.max(1, ...porPagina.map((p) => p[1]));
  const totalTipos = porTipo.reduce((s, t) => s + t.valor, 0);

  return (
    <div className="admin-pilha">
      <header className="admin-cabeca">
        <div>
          <h1>Painel</h1>
          <p className="admin-suave">
            <span className="admin-vivo" aria-hidden="true" />
            Atualiza a cada 10s
            {atualizadoEm && ` · última às ${atualizadoEm.toLocaleTimeString("pt-BR")}`}
          </p>
        </div>
        <label className="admin-filtros">
          <span className="admin-suave">Dia</span>
          <input type="date" className="admin-input" value={dia} onChange={(e) => setDia(e.target.value)} />
          {dia && (
            <button type="button" className="admin-botao admin-botao-fantasma" onClick={() => setDia("")}>
              Limpar
            </button>
          )}
        </label>
      </header>

      {erro && (
        <p className="admin-erro" role="alert">
          {erro}
        </p>
      )}

      <section className="admin-kpis" aria-busy={carregando}>
        {indicadores.map((k) => (
          <div key={k.rotulo} className="admin-cartao admin-kpi">
            <span className="admin-kpi-rotulo">{k.rotulo}</span>
            <span className="admin-kpi-valor">{carregando ? "—" : k.valor}</span>
          </div>
        ))}
      </section>

      <section className="admin-grade">
        <div className="admin-cartao">
          <h2>Eventos por hora</h2>
          <p className="admin-suave admin-legenda-texto">Horário de Brasília</p>
          <div className="admin-barras" role="list">
            {porHora.map((p) => (
              <div
                key={p.rotulo}
                className="admin-barra"
                role="listitem"
                tabIndex={0}
                aria-label={`${p.rotulo}h: ${p.valor} eventos`}
                data-dica={`${p.rotulo}h · ${numero(p.valor)}`}
              >
                <span className="admin-barra-valor" style={{ height: `${(p.valor / maxHora) * 100}%` }} />
                <span className="admin-barra-rotulo">{Number(p.rotulo) % 3 === 0 ? p.rotulo : ""}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-cartao">
          <h2>Páginas mais vistas</h2>
          <p className="admin-suave admin-legenda-texto">Todos os tipos de evento</p>
          {porPagina.length === 0 ? (
            <p className="admin-vazio">Sem dados.</p>
          ) : (
            <ul className="admin-ranking">
              {porPagina.map(([path, total]) => (
                <li key={path}>
                  <span className="admin-mono admin-ranking-nome">{path}</span>
                  <span className="admin-ranking-trilho">
                    <span style={{ width: `${(total / maxPagina) * 100}%` }} />
                  </span>
                  <span className="admin-mono">{numero(total)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="admin-cartao">
        <h2>Distribuição por tipo</h2>
        <div className="admin-pilha-barra" role="img" aria-label={porTipo.map((t) => `${t.rotulo}: ${t.valor}`).join(", ")}>
          {porTipo
            .filter((t) => t.valor > 0)
            .map((t) => (
              <span
                key={t.tipo}
                data-tipo={t.tipo}
                data-dica={`${t.rotulo} · ${numero(t.valor)}`}
                style={{ flexGrow: t.valor }}
              />
            ))}
        </div>
        <ul className="admin-legenda">
          {porTipo.map((t) => (
            <li key={t.tipo}>
              <span className="admin-legenda-cor" data-tipo={t.tipo} aria-hidden="true" />
              {t.rotulo}
              <span className="admin-mono admin-suave">
                {numero(t.valor)}
                {totalTipos > 0 && ` · ${Math.round((t.valor / totalTipos) * 100)}%`}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="admin-cartao">
        <h2>Eventos recentes</h2>
        <div className="admin-tabela-caixa admin-tabela-curta">
          <table className="admin-tabela">
            <thead>
              <tr>
                <th>Quando</th>
                <th>Tipo</th>
                <th>Path</th>
                <th>Detalhes</th>
              </tr>
            </thead>
            <tbody>
              {filtrados.slice(0, 100).map((e) => (
                <tr key={e.id}>
                  <td className="admin-mono admin-nowrap">{dataHora(e.ts)}</td>
                  <td>
                    <SeloTipo tipo={e.tipo} />
                  </td>
                  <td className="admin-mono">{e.path}</td>
                  <td>
                    <Detalhe evento={e} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!carregando && filtrados.length === 0 && <p className="admin-vazio">Nenhum evento.</p>}
        </div>
      </section>
    </div>
  );
}
