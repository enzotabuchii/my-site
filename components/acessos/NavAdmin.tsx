"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGINAS = [
  { href: "/dashboard/acessos", rotulo: "Painel" },
  { href: "/acessos", rotulo: "Registros" },
];

export default function NavAdmin() {
  const atual = usePathname();
  return (
    <nav className="admin-nav" aria-label="Páginas de acessos">
      {PAGINAS.map((p) => (
        <Link key={p.href} href={p.href} aria-current={atual === p.href ? "page" : undefined}>
          {p.rotulo}
        </Link>
      ))}
    </nav>
  );
}
