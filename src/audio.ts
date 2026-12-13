/** Petits bruitages synthétisés (Web Audio), aucun fichier son nécessaire. */
let ctx: AudioContext | null = null
let enabled = true

export function setSound(on: boolean) {
  enabled = on
}

function ac() {
  if (!enabled) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    return ctx
  } catch {
    return null
  }
}

function tone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.06, slide = 0, delay = 0) {
  const a = ac()
  if (!a) return
  const t = a.currentTime + delay
  const o = a.createOscillator()
  const g = a.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(a.destination)
  o.start(t)
  o.stop(t + dur + 0.02)
}

/** « voix » d'un personnage : un petit blip par syllabe, hauteur selon le personnage */
export function blip(pitch = 1) {
  tone(320 * pitch + Math.random() * 40, 0.05, 'triangle', 0.025)
}

export const sfx = {
  click: () => tone(660, 0.06, 'triangle', 0.05, 200),
  card: () => {
    tone(420, 0.08, 'sine', 0.05, 300)
    tone(880, 0.06, 'sine', 0.03, 0, 0.05)
  },
  page: () => tone(200, 0.12, 'sawtooth', 0.015, -120),
  stamp: () => {
    tone(90, 0.25, 'square', 0.08, -40)
    tone(60, 0.3, 'sine', 0.1, -20, 0.02)
  },
  chime: () => {
    ;[523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'sine', 0.05, 0, i * 0.09))
  },
  up: () => tone(520, 0.12, 'sine', 0.04, 260),
  down: () => tone(380, 0.16, 'sine', 0.04, -180),
  door: () => {
    tone(140, 0.2, 'triangle', 0.06, -30)
    tone(300, 0.08, 'triangle', 0.04, 0, 0.18)
  },
}
