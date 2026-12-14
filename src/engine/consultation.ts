/**
 * Moteur de consultation : fonctions pures, sans React.
 * Elles sont utilisées par l'interface ET par le script de vérification des arbres.
 */
import type { Choice, Condition, DialogueNode, Effects, Ending, GaugeId, Gauges, Line, Patient, Phase, Tag } from './types'
import { COMMON_ENDINGS } from '../data/commonEndings'

export type Difficulty = 'douce' | 'normale' | 'experte'

export const GAUGE_IDS: GaugeId[] = ['confiance', 'bienEtre', 'comprehension', 'relation', 'patience']

export const DEFAULT_GAUGES: Gauges = {
  confiance: 35,
  bienEtre: 35,
  comprehension: 5,
  relation: 30,
  patience: 100,
}

/** Coefficient appliqué aux effets négatifs selon la difficulté. */
const NEGATIVE_FACTOR: Record<Difficulty, number> = { douce: 0.6, normale: 1, experte: 1.4 }
/** Usure naturelle de la patience à chaque nœud. */
const PATIENCE_WEAR: Record<Difficulty, number> = { douce: 0, normale: 1, experte: 2 }

export interface HistoryEntry {
  nodeId: string
  choice: string
  tag: Tag
}

export interface ConsultState {
  patientId: string
  difficulty: Difficulty
  nodeId: string
  gauges: Gauges
  flags: string[]
  counters: Record<string, number>
  clues: string[]
  history: HistoryEntry[]
  /** minutes écoulées depuis le début de la séance */
  minutes: number
  /** nœuds visités (dans l'ordre) */
  visited: string[]
  endingId?: string
  /** dernier delta de jauges (pour l'animation « +10 ») */
  lastDelta: Partial<Gauges>
}

export const clamp = (v: number) => Math.max(0, Math.min(100, Math.round(v)))

export function evalCondition(c: Condition | undefined, st: ConsultState): boolean {
  if (!c) return true
  if ('flag' in c) return st.flags.includes(c.flag)
  if ('not' in c) return !st.flags.includes(c.not)
  if ('gauge' in c) {
    const v = st.gauges[c.gauge]
    return (c.min === undefined || v >= c.min) && (c.max === undefined || v <= c.max)
  }
  if ('counter' in c) {
    const v = st.counters[c.counter] ?? 0
    return (c.min === undefined || v >= c.min) && (c.max === undefined || v <= c.max)
  }
  if ('diff' in c) {
    const v = (st.counters[c.diff[0]] ?? 0) - (st.counters[c.diff[1]] ?? 0)
    return (c.min === undefined || v >= c.min) && (c.max === undefined || v <= c.max)
  }
  if ('all' in c) return c.all.every((x) => evalCondition(x, st))
  if ('any' in c) return c.any.some((x) => evalCondition(x, st))
  return true
}

function applyEffects(st: ConsultState, fx: Effects | undefined): ConsultState {
  if (!fx) return st
  const gauges = { ...st.gauges }
  const delta: Partial<Gauges> = { ...st.lastDelta }
  for (const g of GAUGE_IDS) {
    const raw = fx[g]
    if (raw === undefined || raw === 0) continue
    const v = raw < 0 ? raw * NEGATIVE_FACTOR[st.difficulty] : raw
    const before = gauges[g]
    gauges[g] = clamp(before + v)
    delta[g] = (delta[g] ?? 0) + (gauges[g] - before)
  }
  const flags = fx.set ? Array.from(new Set([...st.flags, ...fx.set])) : st.flags
  const counters = { ...st.counters }
  if (fx.count) for (const [k, n] of Object.entries(fx.count)) counters[k] = (counters[k] ?? 0) + n
  const clues = fx.clues ? Array.from(new Set([...st.clues, ...fx.clues])) : st.clues
  return { ...st, gauges, flags, counters, clues, lastDelta: delta }
}

export function getNode(p: Patient, id: string): DialogueNode {
  const n = p.nodes[id]
  if (!n) throw new Error(`[${p.id}] nœud introuvable : ${id}`)
  return n
}

export function getEnding(p: Patient, id: string): Ending {
  const e = p.endings[id] ?? COMMON_ENDINGS[id]
  if (!e) throw new Error(`[${p.id}] fin introuvable : ${id}`)
  return e
}

/** Entre dans un nœud : applique ses effets, le temps, et suit les aiguillages sans répliques. */
function enter(p: Patient, st: ConsultState, nodeId: string, depth = 0): ConsultState {
  if (depth > 50) throw new Error(`[${p.id}] boucle d'aiguillage infinie vers ${nodeId}`)
  const node = getNode(p, nodeId)
  let next: ConsultState = {
    ...st,
    nodeId,
    visited: [...st.visited, nodeId],
    minutes: st.minutes + (node.minutes ?? (node.lines.length ? 3 : 0)),
  }
  next = applyEffects(next, node.fx)
  if (node.lines.length && PATIENCE_WEAR[st.difficulty]) {
    next = applyEffects(next, { patience: -PATIENCE_WEAR[st.difficulty] })
  }
  if (next.gauges.patience <= 0 && !node.ending) {
    return { ...next, endingId: 'craquage' }
  }
  // Nœud « aiguillage » sans répliques : on suit immédiatement.
  if (node.lines.length === 0) return resolveExit(p, next, depth + 1)
  return next
}

/** Calcule la sortie d'un nœud qui n'a pas de choix. */
function resolveExit(p: Patient, st: ConsultState, depth = 0): ConsultState {
  const node = getNode(p, st.nodeId)
  if (node.ending) return { ...st, endingId: node.ending }
  if (node.branch) {
    for (const b of node.branch) if (evalCondition(b.if, st)) return enter(p, st, b.next, depth)
    if (node.else) return enter(p, st, node.else, depth)
    throw new Error(`[${p.id}] aucun aiguillage valide dans ${st.nodeId}`)
  }
  if (node.next) return enter(p, st, node.next, depth)
  throw new Error(`[${p.id}] le nœud ${st.nodeId} n'a pas de sortie`)
}

/** previousEnding : la fin obtenue la dernière fois avec ce patient (s'il revient). */
export function startConsultation(
  p: Patient,
  difficulty: Difficulty,
  previousEnding?: string,
  /** pour une séance de suivi : la fin obtenue avec ce patient la semaine précédente */
  firstVisit?: { endingId: string; kind: string; stars: number },
): ConsultState {
  const flags = previousEnding ? ['revient', `avant_${previousEnding}`] : []
  if (firstVisit) flags.push('s1', `s1_${firstVisit.endingId}`, `s1_${firstVisit.kind}`, firstVisit.stars >= 2 ? 's1_bien' : 's1_dur')
  const base: ConsultState = {
    patientId: p.id,
    difficulty,
    nodeId: p.start,
    gauges: { ...DEFAULT_GAUGES, ...p.startGauges },
    flags,
    counters: {},
    clues: [],
    history: [],
    minutes: 0,
    visited: [],
    lastDelta: {},
  }
  return enter(p, base, p.start)
}

export function visibleLines(p: Patient, st: ConsultState): Line[] {
  // Une fois la fin atteinte, les répliques du dernier nœud ont déjà été lues :
  // on ne les renvoie plus (sinon la fin s'affichait deux fois).
  if (st.endingId) return []
  return getNode(p, st.nodeId).lines.filter((l) => evalCondition(l.if, st))
}

export function availableChoices(p: Patient, st: ConsultState): Choice[] {
  const node = getNode(p, st.nodeId)
  return (node.choices ?? []).filter((c) => evalCondition(c.if, st))
}

export function hasChoices(p: Patient, st: ConsultState): boolean {
  return !!getNode(p, st.nodeId).choices
}

/** La joueuse choisit une réponse. */
export function choose(p: Patient, st: ConsultState, choice: Choice): ConsultState {
  let next: ConsultState = {
    ...st,
    lastDelta: {},
    history: [...st.history, { nodeId: st.nodeId, choice: choice.t, tag: choice.tag }],
  }
  next = applyEffects(next, choice.fx)
  if (next.gauges.patience <= 0) return { ...next, endingId: 'craquage' }
  return enter(p, next, choice.next)
}

/** Fin des répliques d'un nœud sans choix : on avance. */
export function advance(p: Patient, st: ConsultState): ConsultState {
  return resolveExit(p, { ...st, lastDelta: {} })
}

export function currentPhase(p: Patient, st: ConsultState): Phase {
  return getNode(p, st.nodeId).phase
}

/** Profil de style de la joueuse pendant la séance. */
export function styleProfile(st: ConsultState): Array<{ tag: Tag; pct: number }> {
  const counts: Partial<Record<Tag, number>> = {}
  for (const h of st.history) counts[h.tag] = (counts[h.tag] ?? 0) + 1
  const total = st.history.length || 1
  return (Object.entries(counts) as Array<[Tag, number]>)
    .map(([tag, n]) => ({ tag, pct: Math.round((n / total) * 100) }))
    .sort((a, b) => b.pct - a.pct)
}

export const TAG_LABELS: Record<Tag, string> = {
  ecoute: 'Écoute',
  empathie: 'Empathie',
  curiosite: 'Curiosité',
  conseil: 'Conseils',
  jugement: 'Jugement',
  absurde: 'Absurde',
  silence: 'Silence',
  direct: 'Franc-parler',
}

export const GAUGE_LABELS: Record<GaugeId, string> = {
  confiance: 'Confiance',
  bienEtre: 'Bien-être',
  comprehension: 'Compréhension',
  relation: 'Alliance',
  patience: 'Patience',
}

/** Répliques « vous revoilà » à afficher avant l'accueil, si le patient revient. */
export function returnLines(p: Patient, previousEnding?: string): Line[] {
  if (!previousEnding || !p.retour) return []
  return p.retour[previousEnding] ?? p.retour['*'] ?? []
}
