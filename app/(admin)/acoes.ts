"use server";

import { assinaturaSessao, COOKIE, tokenValido } from "@/lib/acessos/autenticacao";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function entrar(_: string | null, dados: FormData): Promise<string | null> {
  const token = String(dados.get("token") ?? "");
  if (!tokenValido(token)) return "Token incorreto.";

  const jar = await cookies();
  jar.set(COOKIE, assinaturaSessao(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  const destino = String(dados.get("destino") ?? "");
  redirect(/^\/(?![/\\])/.test(destino) ? destino : "/acessos");
}

export async function sair() {
  const jar = await cookies();
  jar.delete(COOKIE);
  redirect("/acessos");
}
