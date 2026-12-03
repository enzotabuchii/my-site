import { rotuloTipo } from "@/lib/acessos/formato";

export default function SeloTipo({ tipo }: { tipo: string }) {
  return (
    <span className="admin-selo" data-tipo={tipo}>
      <span className="admin-selo-marca" aria-hidden="true" />
      {rotuloTipo(tipo)}
    </span>
  );
}
