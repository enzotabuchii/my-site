export default function EsferaArmilar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="40" className="esfera-anel" />
      <ellipse cx="50" cy="50" rx="40" ry="13" className="esfera-anel" transform="rotate(-24 50 50)" />
      <ellipse cx="50" cy="50" rx="40" ry="13" className="esfera-anel" transform="rotate(24 50 50)" />
      <ellipse cx="50" cy="50" rx="13" ry="40" className="esfera-anel" />
      <path d="M 14 33 Q 50 52 86 67" className="esfera-faixa" />
      <line x1="50" y1="4" x2="50" y2="96" className="esfera-eixo" />
      <circle cx="50" cy="50" r="4" className="esfera-centro" />
    </svg>
  );
}
