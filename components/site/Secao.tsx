type Props = {
  id: string;
  numero: number;
  titulo: string;
  subtitulo?: string;
  children: React.ReactNode;
};

export default function Secao({ id, numero, titulo, subtitulo, children }: Props) {
  return (
    <section id={id} className="bloco wrap" aria-labelledby={`${id}-titulo`}>
      <header className="bloco-cabeca" data-revelar>
        <span className="bloco-num">{String(numero).padStart(2, "0")}</span>
        <h2 id={`${id}-titulo`}>{titulo}</h2>
        {subtitulo && <p className="bloco-sub">{subtitulo}</p>}
      </header>
      <div className="bloco-corpo">{children}</div>
    </section>
  );
}
