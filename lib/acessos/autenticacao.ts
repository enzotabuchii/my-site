import { createHash, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const COOKIE = "acessos_sessao";

const resumo = (valor: string) => createHash("sha256").update(valor).digest();

export function tokenConfigurado() {
  return Boolean(process.env.ACESSOS_TOKEN);
}

export function tokenValido(candidato: string | null | undefined) {
  const token = process.env.ACESSOS_TOKEN;
  if (!token || !candidato) return false;
  return timingSafeEqual(resumo(candidato), resumo(token));
}

export function assinaturaSessao() {
  return resumo(`sessao:${process.env.ACESSOS_TOKEN}`).toString("hex");
}

export function sessaoValida(valor: string | undefined) {
  if (!tokenConfigurado() || !valor) return false;
  const esperado = Buffer.from(assinaturaSessao());
  const recebido = Buffer.from(valor);
  return esperado.length === recebido.length && timingSafeEqual(esperado, recebido);
}

export async function estaAutenticado() {
  const jar = await cookies();
  if (!tokenConfigurado()) return process.env.NODE_ENV !== "production";
  return sessaoValida(jar.get(COOKIE)?.value);
}
