import EsferaArmilar from "@/components/portugal/EsferaArmilar";

export default function Abertura({ siu }: { siu: boolean }) {
  return (
    <div className="abertura" aria-hidden="true">
      <div className="abertura-faixas">
        <span className="abertura-verde" />
        <span className="abertura-vermelho" />
      </div>
      <div className="abertura-conteudo">
        <EsferaArmilar className="abertura-esfera" />
        <p className="abertura-titulo">{siu ? "SIUUU!" : "Portugal"}</p>
        <p className="abertura-sub">modo desbloqueado</p>
      </div>
    </div>
  );
}
