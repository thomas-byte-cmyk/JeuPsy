/**
 * Affiche chaque enchaînement « dernière réplique → réplique suivante » d'un patient,
 * pour relire la cohérence des dialogues à l'œil.
 *   npm run enchainements -- couple
 */
import { PATIENTS } from '../src/data/patients/index'
import { advance, availableChoices, choose, hasChoices, startConsultation, visibleLines, type ConsultState } from '../src/engine/consultation'

const id = process.argv[2]
const p = PATIENTS.find((x) => x.id === id)
if (!p) { console.log(`Patient inconnu. Choix : ${PATIENTS.map((x) => x.id).join(', ')}`); process.exit(1) }
const seen = new Map<string, string>()
const short = (t: string) => (t.length > 90 ? t.slice(0, 88) + '…' : t)
let n = 0
const walk = (st: ConsultState, last: string, via: string, depth: number) => {
  if (depth > 60 || n++ > 300_000) return
  const lines = visibleLines(p, st)
  if (lines.length) {
    const key = `${via}→${st.nodeId}|${lines[0].t}|${last}`
    if (!seen.has(key)) seen.set(key, `[${via} → ${st.nodeId}]\n   ${short(last)}\n   ↳ ${lines[0].s}: ${short(lines[0].t)}`)
    last = `${lines[lines.length - 1].s}: ${lines[lines.length - 1].t}`
  }
  if (st.endingId) return
  if (hasChoices(p, st)) for (const c of availableChoices(p, st)) walk(choose(p, st, c), `psy (choix): ${c.t}`, st.nodeId, depth + 1)
  else walk(advance(p, st), last, st.nodeId, depth + 1)
}
walk(startConsultation(p, 'douce'), '(début)', 'début', 0)
for (const v of new Set(seen.values())) console.log(v + '\n')
