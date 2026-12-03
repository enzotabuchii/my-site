"use client";

import { useEffect, useState } from "react";

const formato = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
});

export default function Relogio() {
  const [agora, setAgora] = useState<string | null>(null);

  useEffect(() => {
    const atualizar = () => setAgora(formato.format(new Date()));
    atualizar();
    const id = setInterval(atualizar, 15_000);
    return () => clearInterval(id);
  }, []);

  return <time className="relogio">{agora ?? "--:--"}</time>;
}
