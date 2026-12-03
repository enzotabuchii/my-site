import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { apagar, listar, registrar } from "@/lib/acessos/armazenamento";
import { COOKIE, sessaoValida, tokenConfigurado, tokenValido } from "@/lib/acessos/autenticacao";

async function autorizado(req: Request) {
  if (!tokenConfigurado()) return process.env.NODE_ENV !== "production";
  const token = new URL(req.url).searchParams.get("token");
  if (tokenValido(token)) return true;
  const jar = await cookies();
  return sessaoValida(jar.get(COOKIE)?.value);
}

const negado = () => NextResponse.json({ erro: "não autorizado" }, { status: 401 });

export async function GET(req: Request) {
  if (!(await autorizado(req))) return negado();
  const pedido = Number(new URL(req.url).searchParams.get("limit") || "500");
  const limite = Number.isFinite(pedido) ? Math.min(Math.max(pedido, 1), 5000) : 500;
  const eventos = await listar(limite);
  return NextResponse.json({ eventos, total: eventos.length });
}

export async function POST(req: Request) {
  try {
    await registrar(await req.json());
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ erro: "payload inválido" }, { status: 400 });
  }
}

export async function DELETE(req: Request) {
  if (!(await autorizado(req))) return negado();
  await apagar();
  return NextResponse.json({ ok: true });
}
