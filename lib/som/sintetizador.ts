// Todos os sons do site são sintetizados na hora com a Web Audio API: nenhum arquivo de áudio.
// O som começa desligado e só liga com um clique no botão do cabeçalho; a escolha fica no localStorage.

const CHAVE = "som:ligado";
export const EVENTO_SOM = "som-mudou";

export type Efeito =
  | "clique"
  | "ligar"
  | "desligar"
  | "acerto"
  | "erro"
  | "fim"
  | "perfeito"
  | "fanfarra"
  | "siu"
  | "estouro"
  | "adeus";

type Onda = OscillatorType;

let ctx: AudioContext | null = null;
let mestre: GainNode | null = null;
let ruido: AudioBuffer | null = null;
let servo: { ganho: GainNode; osc: OscillatorNode; sub: OscillatorNode; filtro: BiquadFilterNode } | null = null;

let ligadoCache: boolean | null = null;

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key !== CHAVE) return;
    ligadoCache = null;
    if (!somLigado()) pararServo();
  });
}

export function somLigado(): boolean {
  if (ligadoCache !== null) return ligadoCache;
  try {
    ligadoCache = localStorage.getItem(CHAVE) === "1";
  } catch {
    ligadoCache = false;
  }
  return ligadoCache;
}

export function definirSom(ligar: boolean) {
  ligadoCache = ligar;
  try {
    localStorage.setItem(CHAVE, ligar ? "1" : "0");
  } catch {}
  if (ligar) {
    contexto();
    tocar("ligar");
  } else {
    pararServo();
    tocarMesmoDesligado("desligar");
  }
  window.dispatchEvent(new Event(EVENTO_SOM));
}

function contexto(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    mestre = ctx.createGain();
    mestre.gain.value = 0.45;
    const compressor = ctx.createDynamicsCompressor();
    mestre.connect(compressor).connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

function pronto(): AudioContext | null {
  return somLigado() ? contexto() : null;
}

function bufferRuido(c: AudioContext) {
  if (ruido) return ruido;
  ruido = c.createBuffer(1, c.sampleRate, c.sampleRate);
  const dados = ruido.getChannelData(0);
  for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
  return ruido;
}

type OpcoesNota = {
  onda?: Onda;
  volume?: number;
  ataque?: number;
  ate?: number;
  filtro?: number;
  vibrato?: number;
};

function nota(c: AudioContext, freq: number, inicio: number, duracao: number, o: OpcoesNota = {}) {
  const { onda = "triangle", volume = 0.2, ataque = 0.006, ate, filtro, vibrato } = o;
  const t0 = c.currentTime + inicio;
  const osc = c.createOscillator();
  const ganho = c.createGain();
  osc.type = onda;
  osc.frequency.setValueAtTime(freq, t0);
  if (ate) osc.frequency.exponentialRampToValueAtTime(ate, t0 + duracao);

  if (vibrato) {
    const lfo = c.createOscillator();
    const profundidade = c.createGain();
    lfo.frequency.value = 6;
    profundidade.gain.value = vibrato;
    lfo.connect(profundidade).connect(osc.frequency);
    lfo.start(t0);
    lfo.stop(t0 + duracao + 0.05);
  }

  ganho.gain.setValueAtTime(0.0001, t0);
  ganho.gain.exponentialRampToValueAtTime(volume, t0 + ataque);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);

  let saida: AudioNode = osc.connect(ganho);
  if (filtro) {
    const passaBaixa = c.createBiquadFilter();
    passaBaixa.type = "lowpass";
    passaBaixa.frequency.value = filtro;
    saida = saida.connect(passaBaixa);
  }
  saida.connect(mestre!);
  osc.start(t0);
  osc.stop(t0 + duracao + 0.02);
}

function chiado(c: AudioContext, inicio: number, duracao: number, freq: number, volume: number) {
  const t0 = c.currentTime + inicio;
  const fonte = c.createBufferSource();
  fonte.buffer = bufferRuido(c);
  const banda = c.createBiquadFilter();
  banda.type = "bandpass";
  banda.frequency.setValueAtTime(freq, t0);
  banda.frequency.exponentialRampToValueAtTime(Math.max(80, freq / 4), t0 + duracao);
  banda.Q.value = 0.8;
  const ganho = c.createGain();
  ganho.gain.setValueAtTime(volume, t0);
  ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + duracao);
  fonte.connect(banda).connect(ganho).connect(mestre!);
  fonte.start(t0, Math.random() * 0.5);
  fonte.stop(t0 + duracao + 0.02);
}

const variar = (f: number, quanto = 0.04) => f * (1 + (Math.random() * 2 - 1) * quanto);

const EFEITOS: Record<Efeito, (c: AudioContext) => void> = {
  clique: (c) => nota(c, variar(1500), 0, 0.05, { onda: "triangle", volume: 0.05, ate: 900 }),

  ligar: (c) => {
    nota(c, 523, 0, 0.12, { volume: 0.12 });
    nota(c, 784, 0.08, 0.2, { volume: 0.12 });
  },

  desligar: (c) => {
    nota(c, 784, 0, 0.12, { volume: 0.1 });
    nota(c, 392, 0.08, 0.2, { volume: 0.1 });
  },

  acerto: (c) => {
    nota(c, 659, 0, 0.14, { volume: 0.16 });
    nota(c, 988, 0.09, 0.3, { volume: 0.16 });
  },

  erro: (c) => {
    nota(c, 220, 0, 0.22, { onda: "square", volume: 0.07, ate: 140, filtro: 900 });
    nota(c, 165, 0.12, 0.26, { onda: "square", volume: 0.06, ate: 110, filtro: 700 });
  },

  fim: (c) => {
    [523, 659, 784].forEach((f, i) => nota(c, f, i * 0.1, 0.3, { volume: 0.13 }));
  },

  perfeito: (c) => {
    [523, 659, 784, 1047, 1319].forEach((f, i) => nota(c, f, i * 0.08, 0.35, { volume: 0.12 }));
    nota(c, 1568, 0.45, 0.7, { volume: 0.1, vibrato: 8 });
  },

  // Uma fanfarra curta de metais, original, para a entrada do modo Portugal.
  fanfarra: (c) => {
    const metal = { onda: "sawtooth" as Onda, volume: 0.09, filtro: 2200, ataque: 0.02 };
    const frase: [number, number, number][] = [
      [392, 0, 0.16],
      [392, 0.18, 0.1],
      [523, 0.3, 0.32],
      [659, 0.66, 0.16],
      [587, 0.84, 0.16],
      [523, 1.02, 0.16],
      [784, 1.2, 0.7],
    ];
    for (const [f, t, d] of frase) {
      nota(c, f, t, d, metal);
      nota(c, f / 2, t, d, { ...metal, volume: 0.05 });
    }
    nota(c, 1047, 1.2, 0.7, { volume: 0.05, vibrato: 6 });
    chiado(c, 1.2, 0.5, 6000, 0.05);
  },

  // "SIUUU": um glissando com formante de vogal.
  siu: (c) => {
    nota(c, 330, 0, 0.12, { onda: "sawtooth", volume: 0.08, filtro: 3000 });
    chiado(c, 0, 0.12, 5000, 0.08);
    nota(c, 300, 0.1, 1.1, { onda: "sawtooth", volume: 0.1, ate: 620, filtro: 1400, vibrato: 10, ataque: 0.05 });
    nota(c, 600, 0.1, 1.1, { onda: "triangle", volume: 0.06, ate: 1240, vibrato: 14, ataque: 0.05 });
  },

  estouro: (c) => {
    const corpo = variar(180, 0.3);
    nota(c, corpo, 0, 0.3, { onda: "sine", volume: 0.18, ate: 40 });
    chiado(c, 0, variar(0.6, 0.2), variar(3000, 0.4), 0.16);
    for (let i = 0; i < 6; i++) chiado(c, 0.15 + Math.random() * 0.5, 0.05, variar(7000, 0.3), 0.04);
  },

  adeus: (c) => {
    [784, 659, 523].forEach((f, i) => nota(c, f, i * 0.09, 0.25, { volume: 0.09 }));
  },
};

export function tocar(efeito: Efeito) {
  const c = pronto();
  if (!c || !mestre) return;
  try {
    EFEITOS[efeito](c);
  } catch {}
}

function tocarMesmoDesligado(efeito: Efeito) {
  if (!ctx || !mestre) return;
  try {
    EFEITOS[efeito](ctx);
  } catch {}
}

// Zumbido do servo do braço: volume e tom acompanham a velocidade angular das juntas (rad por quadro).
export function atualizarServo(velocidade: number) {
  const c = pronto();
  if (!c || !mestre) return;
  if (!servo) {
    const osc = c.createOscillator();
    const sub = c.createOscillator();
    const filtro = c.createBiquadFilter();
    const ganho = c.createGain();
    osc.type = "sawtooth";
    sub.type = "square";
    filtro.type = "lowpass";
    filtro.Q.value = 6;
    ganho.gain.value = 0;
    osc.connect(filtro);
    sub.connect(filtro);
    filtro.connect(ganho).connect(mestre);
    osc.start();
    sub.start();
    servo = { ganho, osc, sub, filtro };
  }

  const v = Math.min(velocidade, 0.25) / 0.25;
  const agora = c.currentTime;
  const freq = 70 + v * 170;
  servo.osc.frequency.setTargetAtTime(freq, agora, 0.04);
  servo.sub.frequency.setTargetAtTime(freq * 0.501, agora, 0.04);
  servo.filtro.frequency.setTargetAtTime(400 + v * 1600, agora, 0.04);
  servo.ganho.gain.setTargetAtTime(v < 0.02 ? 0 : 0.025 + v * 0.05, agora, v < 0.02 ? 0.08 : 0.03);
}

export function pararServo() {
  if (!ctx || !servo) return;
  servo.ganho.gain.setTargetAtTime(0, ctx.currentTime, 0.05);
}
