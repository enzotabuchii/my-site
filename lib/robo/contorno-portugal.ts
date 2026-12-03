const CONTORNO: [number, number][] = [
  [-8.87, 41.87], [-8.65, 42.05], [-8.2, 42.15], [-8.08, 41.81], [-7.6, 41.86],
  [-7.2, 41.88], [-6.85, 41.95], [-6.55, 41.95], [-6.19, 41.58], [-6.5, 41.3],
  [-6.93, 41.03], [-6.8, 40.85], [-6.85, 40.25], [-7.02, 39.67], [-7.5, 39.66],
  [-7.3, 39.45], [-7.0, 38.85], [-7.32, 38.44], [-6.98, 38.13], [-7.3, 37.9],
  [-7.5, 37.5], [-7.4, 37.18], [-7.9, 36.97], [-8.3, 37.08], [-8.6, 37.12],
  [-8.99, 37.02], [-8.8, 37.4], [-8.8, 37.9], [-8.9, 38.5], [-9.21, 38.42],
  [-9.12, 38.68], [-9.5, 38.78], [-9.35, 39.36], [-9.08, 39.6], [-8.9, 40.1],
  [-8.75, 40.65], [-8.67, 41.15], [-8.79, 41.5], [-8.87, 41.87],
];

const LAT_MEDIA = 39.6;
const ESCALA = 44;
const CENTRO = { x: 330, y: 222, lon: -7.7, lat: 39.55 };

const pontos = CONTORNO.map(([lon, lat]) => ({
  x: CENTRO.x + (lon - CENTRO.lon) * ESCALA * Math.cos((LAT_MEDIA * Math.PI) / 180),
  y: CENTRO.y - (lat - CENTRO.lat) * ESCALA,
}));

const acumulado = pontos.reduce<number[]>((acc, p, i) => {
  if (i === 0) return [0];
  const anterior = pontos[i - 1];
  acc.push(acc[i - 1] + Math.hypot(p.x - anterior.x, p.y - anterior.y));
  return acc;
}, []);

const PERIMETRO = acumulado[acumulado.length - 1];
const DURACAO_MS = 9000;

export function pontoNoContorno(t: number) {
  const distancia = ((t % DURACAO_MS) / DURACAO_MS) * PERIMETRO;
  let i = 1;
  while (i < acumulado.length - 1 && acumulado[i] < distancia) i++;
  const a = pontos[i - 1];
  const b = pontos[i];
  const trecho = acumulado[i] - acumulado[i - 1] || 1;
  const f = (distancia - acumulado[i - 1]) / trecho;
  return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f };
}
