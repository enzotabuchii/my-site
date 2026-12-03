import { sair } from "@/app/(admin)/acoes";
import Entrar from "@/components/acessos/Entrar";
import NavAdmin from "@/components/acessos/NavAdmin";
import { estaAutenticado, tokenConfigurado } from "@/lib/acessos/autenticacao";
import type { Metadata } from "next";
import "@/styles/admin.css";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const autenticado = await estaAutenticado();
  const semToken = !tokenConfigurado();

  return (
    <div className="admin">
      <header className="admin-topo">
        <div className="admin-marca">
          <span className="admin-logo" aria-hidden="true" />
          <span>Acessos</span>
          {semToken && <span className="admin-aviso">modo dev, sem token</span>}
        </div>
        {autenticado && (
          <div className="admin-topo-acoes">
            <NavAdmin />
            {!semToken && (
              <form action={sair}>
                <button type="submit" className="admin-botao admin-botao-fantasma">
                  Sair
                </button>
              </form>
            )}
          </div>
        )}
      </header>
      <main className="admin-corpo">{autenticado ? children : <Entrar semToken={semToken} />}</main>
    </div>
  );
}
