"use client";

import { entrar } from "@/app/(admin)/acoes";
import { usePathname } from "next/navigation";
import { useActionState } from "react";

export default function Entrar({ semToken }: { semToken: boolean }) {
  const destino = usePathname();
  const [erro, acao, pendente] = useActionState(entrar, null);

  if (semToken) {
    return (
      <section className="admin-cartao admin-entrar">
        <h1>Configuração pendente</h1>
        <p>
          Defina <code>ACESSOS_TOKEN</code> nas variáveis de ambiente (Vercel → Settings → Environment Variables) para
          liberar esta página em produção.
        </p>
        <pre>ACESSOS_TOKEN=&quot;$(openssl rand -hex 32)&quot;</pre>
      </section>
    );
  }

  return (
    <form className="admin-cartao admin-entrar" action={acao}>
      <h1>Área restrita</h1>
      <p>Informe o token de acesso para ver os registros.</p>
      <input type="hidden" name="destino" value={destino} />
      <label className="admin-campo">
        <span>Token</span>
        <input type="password" name="token" autoComplete="current-password" required autoFocus />
      </label>
      {erro && (
        <p className="admin-erro" role="alert">
          {erro}
        </p>
      )}
      <button type="submit" className="admin-botao" disabled={pendente}>
        {pendente ? "Verificando…" : "Entrar"}
      </button>
    </form>
  );
}
