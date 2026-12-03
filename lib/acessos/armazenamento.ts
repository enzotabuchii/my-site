import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Acesso } from "./tipos";

const CHAVE = "acessos";
const MAX = 5000;
const ARQUIVO = path.join(process.cwd(), "data", "acessos.json");

async function redis() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  const { Redis } = await import("@upstash/redis");
  return new Redis({ url, token });
}

async function lerArquivo(): Promise<string[]> {
  try {
    return JSON.parse(await readFile(ARQUIVO, "utf8"));
  } catch {
    return [];
  }
}

export async function registrar(evento: Omit<Acesso, "id">) {
  const payload = JSON.stringify({ id: randomUUID(), ...evento });

  const r = await redis();
  if (r) {
    try {
      await r.lpush(CHAVE, payload);
      await r.ltrim(CHAVE, 0, MAX - 1);
      return;
    } catch {}
  }

  try {
    const lista = await lerArquivo();
    lista.unshift(payload);
    if (lista.length > MAX) lista.length = MAX;
    await mkdir(path.dirname(ARQUIVO), { recursive: true });
    await writeFile(ARQUIVO, JSON.stringify(lista), "utf8");
  } catch {}
}

export async function listar(limite = 500): Promise<Acesso[]> {
  const r = await redis();
  if (r) {
    try {
      const brutos = await r.lrange<string | Acesso>(CHAVE, 0, limite - 1);
      return brutos.map((b) => (typeof b === "string" ? (JSON.parse(b) as Acesso) : b));
    } catch {}
  }
  const lista = await lerArquivo();
  return lista.slice(0, limite).map((b) => JSON.parse(b) as Acesso);
}

export async function apagar() {
  const r = await redis();
  if (r) {
    try {
      await r.del(CHAVE);
      return;
    } catch {}
  }
  try {
    await writeFile(ARQUIVO, "[]", "utf8");
  } catch {}
}
