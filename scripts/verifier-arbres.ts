/**
 * Vérifie tous les arbres narratifs.
 *   npm run verifier
 *
 * 1. Contrôles statiques : cibles existantes, nœuds orphelins, fins inutilisées,
 *    indices inexistants, personnages inconnus, nombre de choix.
 * 2. Simulation exhaustive : on joue TOUS les chemins possibles avec le vrai moteur,
 *    dans les 3 difficultés, et on vérifie qu'aucun ne plante et que chaque fin
 *    et chaque nœud est réellement atteignable.
 */
import { PATIENTS } from '../src/data/patients/index'
import { CALENDAR } from '../src/data/calendar'
import { COMMON_ENDINGS } from '../src/data/commonEndings'
import {
  advance, availableChoices, choose, getNode, hasChoices, startConsultation,
  type ConsultState, type Difficulty,
} from '../src/engine/consultation'
import type { Patient } from '../src/engine/types'

let errors = 0
let warnings = 0
const err = (p: string, m: string) => { errors++; console.log(`  ❌ [${p}] ${m}`) }
const warn = (p: string, m: string) => { warnings++; console.log(`  ⚠️  [${p}] ${m}`) }

function staticChecks(p: Patient) {
  const ids = new Set(Object.keys(p.nodes))
  const endingIds = new Set([...Object.keys(p.endings), ...Object.keys(COMMON_ENDINGS)])
  const speakers = new Set([...Object.keys(p.characters), 'psy', 'narr'])
  if (!ids.has(p.start)) err(p.id, `nœud de départ inconnu : ${p.start}`)
  const usedEndings = new Set<string>()
  const usedClues = new Set<string>()
  const edges = new Map<string, string[]>()
  for (const [id, n] of Object.entries(p.nodes)) {
    const outs: string[] = []
    const exits = [n.choices, n.branch, n.next, n.ending].filter((x) => x !== undefined).length
    if (exits === 0) err(p.id, `${id} n'a aucune sortie`)
    if (exits > 1) err(p.id, `${id} a plusieurs types de sortie (choices/branch/next/ending)`)
    if (n.lines.length === 0 && !n.branch && !n.next) err(p.id, `${id} est vide`)
    for (const l of n.lines) {
      if (!speakers.has(l.s)) err(p.id, `${id} : personnage inconnu « ${l.s} »`)
      if (!l.t.trim()) err(p.id, `${id} : réplique vide`)
    }
    n.fx?.clues?.forEach((c) => usedClues.add(c))
    if (n.choices) {
      if (n.choices.length < 2 || n.choices.length > 4) warn(p.id, `${id} propose ${n.choices.length} choix`)
      for (const c of n.choices) { outs.push(c.next); c.fx?.clues?.forEach((x) => usedClues.add(x)) }
    }
    if (n.branch) { for (const b of n.branch) outs.push(b.next); if (n.else) outs.push(n.else); else warn(p.id, `${id} : aiguillage sans « else »`) }
    if (n.next) outs.push(n.next)
    if (n.ending) { usedEndings.add(n.ending); if (!endingIds.has(n.ending)) err(p.id, `${id} → fin inconnue « ${n.ending} »`) }
    for (const o of outs) if (!ids.has(o)) err(p.id, `${id} → nœud inconnu « ${o} »`)
    edges.set(id, outs)
  }
  // atteignabilité statique
  const seen = new Set<string>([p.start]); const stack = [p.start]
  while (stack.length) { const c = stack.pop()!; for (const o of edges.get(c) ?? []) if (!seen.has(o) && ids.has(o)) { seen.add(o); stack.push(o) } }
  for (const id of ids) if (!seen.has(id)) err(p.id, `nœud orphelin (jamais atteint) : ${id}`)
  for (const e of Object.keys(p.endings)) if (!usedEndings.has(e)) err(p.id, `fin jamais utilisée : ${e}`)
  for (const c of usedClues) if (!p.clues[c]) err(p.id, `indice inconnu : ${c}`)
  for (const c of Object.keys(p.clues)) if (!usedClues.has(c)) err(p.id, `indice jamais découvert : ${c}`)
}

interface SimResult { paths: number; endings: Map<string, number>; nodes: Set<string>; maxLen: number; minLen: number; clueMax: number }

function simulate(p: Patient, diff: Difficulty): SimResult {
  const r: SimResult = { paths: 0, endings: new Map(), nodes: new Set(), maxLen: 0, minLen: Infinity, clueMax: 0 }
  const MAX_PATHS = 200_000
  const walk = (st: ConsultState, depth: number) => {
    if (r.paths > MAX_PATHS) return
    if (depth > 80) { err(p.id, `chemin trop long (boucle ?) : ${st.visited.slice(-6).join(' → ')}`); return }
    st.visited.forEach((v) => r.nodes.add(v))
    if (st.endingId) {
      r.paths++
      r.endings.set(st.endingId, (r.endings.get(st.endingId) ?? 0) + 1)
      r.maxLen = Math.max(r.maxLen, st.history.length); r.minLen = Math.min(r.minLen, st.history.length)
      r.clueMax = Math.max(r.clueMax, st.clues.length)
      return
    }
    if (hasChoices(p, st)) {
      const cs = availableChoices(p, st)
      if (cs.length === 0) { err(p.id, `aucun choix disponible dans ${st.nodeId} (impasse)`); return }
      for (const c of cs) {
        try { walk(choose(p, st, c), depth + 1) } catch (e) { err(p.id, `${st.nodeId} / « ${c.t.slice(0, 40)}… » : ${(e as Error).message}`) }
      }
    } else {
      if (getNode(p, st.nodeId).lines.length === 0) { err(p.id, `état bloqué sur un aiguillage : ${st.nodeId}`); return }
      try { walk(advance(p, st), depth + 1) } catch (e) { err(p.id, `${st.nodeId} : ${(e as Error).message}`) }
    }
  }
  walk(startConsultation(p, diff), 0)
  return r
}

console.log('\n🩺 Vérification des arbres narratifs\n')
const calendarIds = new Set(CALENDAR.flatMap((d) => d.slots.map((s) => s.patientId)))
for (const p of PATIENTS) {
  console.log(`▶ ${p.name} — ${p.archetype} (${Object.keys(p.nodes).length} nœuds, ${Object.keys(p.endings).length} fins, ${Object.keys(p.clues).length} indices)`)
  if (!calendarIds.has(p.id)) warn(p.id, 'patient absent du calendrier')
  staticChecks(p)
  for (const diff of ['douce', 'normale', 'experte'] as Difficulty[]) {
    const r = simulate(p, diff)
    const list = [...r.endings.entries()].map(([k, v]) => `${k}:${v}`).join(', ')
    console.log(`   ${diff.padEnd(8)} ${String(r.paths).padStart(6)} parcours, ${r.minLen}–${r.maxLen} choix, fins → ${list}`)
    if (diff === 'normale') {
      for (const id of Object.keys(p.nodes)) if (!r.nodes.has(id)) err(p.id, `nœud jamais atteint en jouant : ${id}`)
      for (const e of Object.keys(p.endings)) if (!r.endings.has(e)) err(p.id, `fin jamais atteinte en jouant : ${e}`)
      if (r.clueMax < Object.keys(p.clues).length) warn(p.id, `au mieux ${r.clueMax}/${Object.keys(p.clues).length} indices dans une même partie`)
    }
  }
}
for (const id of calendarIds) if (!PATIENTS.find((p) => p.id === id)) err('calendrier', `patient inconnu : ${id}`)

console.log(`\n${errors === 0 ? '✅' : '❌'} ${errors} erreur(s), ${warnings} avertissement(s)\n`)
process.exit(errors ? 1 : 0)
