export default function Caravela() {
  return (
    <div className="mar" aria-hidden="true">
      <svg className="gaivota gaivota-1" viewBox="0 0 30 12">
        <path d="M 1 9 Q 8 1 15 8 Q 22 1 29 9" />
      </svg>
      <svg className="gaivota gaivota-2" viewBox="0 0 30 12">
        <path d="M 1 9 Q 8 1 15 8 Q 22 1 29 9" />
      </svg>

      <div className="caravela-trilho">
        <svg className="caravela" viewBox="0 0 220 180" width="220" height="180">
          <line x1="92" y1="14" x2="92" y2="128" className="cv-mastro" />
          <line x1="140" y1="38" x2="140" y2="128" className="cv-mastro" />
          <line x1="92" y1="14" x2="196" y2="112" className="cv-cabo" />
          <line x1="92" y1="14" x2="30" y2="122" className="cv-cabo" />

          <g className="cv-vela-grupo">
            <path d="M 62 32 Q 92 26 122 32 Q 128 70 118 104 Q 92 110 66 104 Q 56 70 62 32 Z" className="cv-vela" />
            <path d="M 88 46 h 8 v 16 h 16 v 8 h -16 v 22 h -8 v -22 h -16 v -8 h 16 Z" className="cv-cruz" />
          </g>
          <g className="cv-vela-grupo cv-vela-grupo-2">
            <path d="M 124 50 Q 140 46 158 50 Q 163 80 156 108 Q 140 112 126 108 Q 120 80 124 50 Z" className="cv-vela" />
            <path d="M 137 63 h 6 v 11 h 10 v 6 h -10 v 14 h -6 v -14 h -10 v -6 h 10 Z" className="cv-cruz" />
          </g>

          <path d="M 92 14 L 116 18 L 92 25 Z" className="cv-bandeira" />
          <path d="M 140 38 L 158 41 L 140 46 Z" className="cv-bandeira cv-bandeira-2" />

          <path d="M 18 120 L 200 120 L 180 150 Q 110 162 40 150 Z" className="cv-casco" />
          <path d="M 28 130 L 192 130 M 36 140 L 186 140" className="cv-tabuas" />
          <path d="M 182 120 L 200 104 L 206 120" className="cv-casco" />
          <path d="M 18 120 L 14 106 L 34 108 L 34 120" className="cv-casco" />
          <circle cx="60" cy="134" r="3" className="cv-escotilha" />
          <circle cx="100" cy="135" r="3" className="cv-escotilha" />
          <circle cx="140" cy="134" r="3" className="cv-escotilha" />
        </svg>
      </div>

      <svg className="onda onda-fundo" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0 30 Q 75 10 150 30 T 300 30 T 450 30 T 600 30 T 750 30 T 900 30 T 1050 30 T 1200 30 V 60 H 0 Z" />
      </svg>
      <svg className="onda onda-frente" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d="M0 34 Q 50 18 100 34 T 200 34 T 300 34 T 400 34 T 500 34 T 600 34 T 700 34 T 800 34 T 900 34 T 1000 34 T 1100 34 T 1200 34 V 60 H 0 Z" />
      </svg>
    </div>
  );
}
