export const LARGURA = 660;
export const ALTURA = 470;
export const BASE = { x: 330, y: 400 };
export const ELO_1 = 170;
export const ELO_2 = 145;
export const ALCANCE = ELO_1 + ELO_2;
export const LIMITE_MESA = BASE.y - 12;

export type Pose = {
  q1: number;
  q2: number;
  cotoveloX: number;
  cotoveloY: number;
  pontaX: number;
  pontaY: number;
  alcance: number;
};

export function resolver(alvoX: number, alvoY: number): Pose {
  let dx = alvoX - BASE.x;
  let dy = Math.min(alvoY, LIMITE_MESA) - BASE.y;
  let d = Math.hypot(dx, dy) || 1;
  const max = ALCANCE - 0.5;
  const min = Math.abs(ELO_1 - ELO_2) + 20;
  if (d > max || d < min) {
    const limite = d > max ? max : min;
    dx *= limite / d;
    dy *= limite / d;
    d = limite;
  }

  const c = (d * d - ELO_1 ** 2 - ELO_2 ** 2) / (2 * ELO_1 * ELO_2);
  const q2abs = Math.acos(Math.max(-1, Math.min(1, c)));

  const [a, b] = [q2abs, -q2abs].map((q2) => {
    const q1 = Math.atan2(dy, dx) - Math.atan2(ELO_2 * Math.sin(q2), ELO_1 + ELO_2 * Math.cos(q2));
    return { q1, q2, cotoveloX: BASE.x + ELO_1 * Math.cos(q1), cotoveloY: BASE.y + ELO_1 * Math.sin(q1) };
  });
  const cotoveloAlto = a.cotoveloY < b.cotoveloY ? a : b;

  return { ...cotoveloAlto, pontaX: BASE.x + dx, pontaY: BASE.y + dy, alcance: d / ALCANCE };
}

export const graus = (rad: number) => Math.round((rad * 180) / Math.PI);

export function lissajous(t: number) {
  const s = t / 1400;
  return { x: BASE.x + Math.sin(s) * 190, y: 190 + Math.sin(s * 2) * 70 };
}
