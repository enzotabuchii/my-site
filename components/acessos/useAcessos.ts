"use client";

import type { Acesso } from "@/lib/acessos/tipos";
import { useCallback, useEffect, useState } from "react";

export function useAcessos(limite: number, intervaloMs?: number) {
  const [eventos, setEventos] = useState<Acesso[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [atualizadoEm, setAtualizadoEm] = useState<Date | null>(null);

  const carregar = useCallback(async () => {
    try {
      const res = await fetch(`/api/acessos?limit=${limite}`, { cache: "no-store" });
      const dados = await res.json();
      if (!res.ok) throw new Error(dados.erro || "falha ao carregar");
      setEventos(dados.eventos ?? []);
      setErro(null);
      setAtualizadoEm(new Date());
    } catch (e) {
      setErro(e instanceof Error ? e.message : "falha ao carregar");
    } finally {
      setCarregando(false);
    }
  }, [limite]);

  useEffect(() => {
    carregar();
    if (!intervaloMs) return;
    const id = setInterval(carregar, intervaloMs);
    return () => clearInterval(id);
  }, [carregar, intervaloMs]);

  return { eventos, carregando, erro, atualizadoEm, carregar };
}
