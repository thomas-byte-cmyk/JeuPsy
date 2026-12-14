import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Choice, Line, Mood, Patient, Phase, SceneEffect } from '../engine/types'
import {
  advance, availableChoices, choose, currentPhase, GAUGE_IDS, GAUGE_LABELS, getNode, hasChoices,
  startConsultation, returnLines, TAG_LABELS, visibleLines, type ConsultState, type Difficulty,
} from '../engine/consultation'
import { Office } from '../art/Office'
import { Character } from '../art/Character'
import { blip, sfx } from '../audio'
import { GaugeIcon } from '../ui/GaugeIcon'

interface Props {
  patient: Patient
  slotTime: string
  difficulty: Difficulty
  psyName: string
  textSpeed: 'lente' | 'normale' | 'rapide'
  shelf: string[]
  /** fin obtenue la dernière fois, si le patient revient */
  previousEnding?: string
  /** séance de suivi : fin de la semaine précédente */
  firstVisit?: { endingId: string; kind: string; stars: number }
  onEnd: (st: ConsultState) => void
  onQuit: () => void
}

const PHASES: Array<{ id: Phase; label: string }> = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'discussion', label: 'Discussion' },
  { id: 'exploration', label: 'Exploration' },
  { id: 'conclusion', label: 'Conclusion' },
]

const SPEED = { lente: 22, normale: 38, rapide: 80 } // caractères / seconde

const CRAQUAGE_LINES: Line[] = [
  { s: 'narr', t: 'Quelque chose fait « clic » dans votre tête. Votre sourire professionnel se fige. Votre stylo tremble légèrement.' },
  { s: 'psy', t: 'Vous savez quoi ? On va s’arrêter là pour aujourd’hui.' },
]

const TAG_HINT: Record<string, string> = {
  ecoute: '👂', empathie: '🤍', curiosite: '🔍', conseil: '💡', jugement: '⚖️', absurde: '🌀', silence: '🤫', direct: '🎯',
}

function fmtClock(base: string, minutes: number) {
  const [h, m] = base.split(':').map(Number)
  const t = h * 60 + m + minutes
  return { total: t, label: `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}` }
}

export function Consultation({ patient, slotTime, difficulty, psyName, textSpeed, shelf, previousEnding, firstVisit, onEnd, onQuit }: Props) {
  const [st, setSt] = useState<ConsultState>(() => startConsultation(patient, difficulty, previousEnding, firstVisit))
  // Si le patient revient, il se souvient de sa dernière visite.
  const [prefix, setPrefix] = useState<Line[]>(() => returnLines(patient, previousEnding))
  const [lineIdx, setLineIdx] = useState(0)
  const [typed, setTyped] = useState(0)
  const [moods, setMoods] = useState<Record<string, Mood>>({})
  const [scene, setScene] = useState<SceneEffect | null>(null)
  const [notebook, setNotebook] = useState(false)
  const [menu, setMenu] = useState(false)
  const [deltas, setDeltas] = useState<Array<{ id: number; g: string; v: number }>>([])
  const [newClue, setNewClue] = useState(false)
  const [choosing, setChoosing] = useState<number | null>(null)
  const deltaId = useRef(0)
  const ended = useRef(false)

  const craquage = st.endingId === 'craquage'
  const lines: Line[] = useMemo(
    () => (craquage ? [...prefix, ...CRAQUAGE_LINES] : [...prefix, ...visibleLines(patient, st)]),
    [patient, st, prefix, craquage],
  )
  const line = lines[lineIdx] as Line | undefined
  const fullyTyped = line ? typed >= line.t.length : true
  const atChoices = !line && !st.endingId && hasChoices(patient, st)
  const choices = atChoices ? availableChoices(patient, st) : []
  const phase = currentPhase(patient, st)
  const clock = fmtClock(slotTime, st.minutes)
  const speakerIds = Object.keys(patient.characters)

  // ── effets d'entrée de nœud (scène, deltas, indices)
  useEffect(() => {
    const node = getNode(patient, st.nodeId)
    if (node.scene) {
      setScene(node.scene)
      const t = setTimeout(() => setScene(null), node.scene === 'rain' || node.scene === 'dim' ? 6000 : 2400)
      return () => clearTimeout(t)
    }
  }, [patient, st.nodeId, st.visited.length])

  useEffect(() => {
    const entries = Object.entries(st.lastDelta).filter(([, v]) => v)
    if (!entries.length) return
    const add = entries.map(([g, v]) => ({ id: ++deltaId.current, g, v: v as number }))
    setDeltas((d) => [...d, ...add])
    if (entries.some(([, v]) => (v as number) > 0)) sfx.up()
    else sfx.down()
    const t = setTimeout(() => setDeltas((d) => d.filter((x) => !add.includes(x))), 1800)
    return () => clearTimeout(t)
  }, [st.lastDelta])

  const clueCount = st.clues.length
  const prevClues = useRef(0)
  useEffect(() => {
    if (clueCount > prevClues.current) {
      setNewClue(true)
      const t = setTimeout(() => setNewClue(false), 2200)
      prevClues.current = clueCount
      return () => clearTimeout(t)
    }
    prevClues.current = clueCount
  }, [clueCount])

  // ── machine à écrire
  useEffect(() => {
    if (!line || fullyTyped) return
    const cps = SPEED[textSpeed] * (line.s === 'narr' ? 1.4 : 1)
    const step = Math.max(1, Math.round(cps / 30))
    const t = setTimeout(() => {
      setTyped((n) => Math.min(line.t.length, n + step))
      if (line.s !== 'narr' && typed % 3 === 0 && /\w/.test(line.t[typed] ?? '')) {
        const idx = speakerIds.indexOf(line.s)
        blip(line.s === 'psy' ? 1.35 : 0.8 + idx * 0.25)
      }
    }, 1000 / 30)
    return () => clearTimeout(t)
  }, [line, typed, fullyTyped, textSpeed, speakerIds])

  // ── humeur des personnages
  useEffect(() => {
    if (line && line.m && line.s in patient.characters) setMoods((m) => ({ ...m, [line.s]: line.m! }))
  }, [line, patient.characters])

  // ── fin de consultation
  useEffect(() => {
    if (!line && st.endingId && !ended.current) {
      ended.current = true
      onEnd(st)
    }
  }, [line, st, onEnd])

  // Anti double-tap : un tap juste après un changement de réplique est ignoré
  // (évite de sauter une réplique ou d'avoir l'impression qu'une scène se rejoue).
  const lastStep = useRef(0)
  const next = useCallback(() => {
    if (notebook || menu || choosing !== null) return
    const now = Date.now()
    if (now - lastStep.current < 280) return
    lastStep.current = now
    if (line && !fullyTyped) {
      setTyped(line.t.length)
      return
    }
    if (line) {
      sfx.page()
      setLineIdx((i) => i + 1)
      setTyped(0)
      return
    }
    if (st.endingId || hasChoices(patient, st)) return
    const n = advance(patient, st)
    setSt(n)
    setPrefix([])
    setLineIdx(0)
    setTyped(0)
  }, [line, fullyTyped, st, patient, notebook, menu, choosing])

  // Plus d'écran « vide » où il faudrait deviner qu'il faut toucher : on enchaîne seul.
  useEffect(() => {
    if (line || st.endingId || hasChoices(patient, st)) return
    const t = setTimeout(() => {
      setSt(advance(patient, st))
      setPrefix([])
      setLineIdx(0)
      setTyped(0)
    }, 120)
    return () => clearTimeout(t)
  }, [line, st, patient])

  const pick = useCallback(
    (c: Choice, i: number) => {
      if (choosing !== null) return
      sfx.card()
      setChoosing(i)
      setTimeout(() => {
        const n = choose(patient, st, c)
        setSt(n)
        setPrefix([])
        setLineIdx(0)
        setTyped(0)
        setChoosing(null)
      }, 420)
    },
    [patient, st, choosing],
  )

  // ── clavier
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setNotebook(false)
        setMenu((m) => !m)
        return
      }
      if (e.key === 'c' || e.key === 'C') {
        setNotebook((v) => !v)
        return
      }
      if (atChoices) {
        const n = Number(e.key)
        if (n >= 1 && n <= choices.length) pick(choices[n - 1], n - 1)
        return
      }
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        next()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [atChoices, choices, next, pick])

  const speaking = line && line.s in patient.characters ? line.s : null
  const portrait = usePortrait()
  const tail = speaking && speakerIds.length === 2 ? (speakerIds.indexOf(speaking) === 0 ? '38%' : '62%') : '50%'
  const positions = speakerIds.length === 2 ? [660, 945] : [800]
  const hideGauges = difficulty === 'experte'

  return (
    <div
      className={`consult scene-${scene ?? 'none'}`}
      onClick={(e) => {
        // Toucher n'importe où (personnage, bulle, fond) fait avancer, sauf sur un bouton, les fiches ou une fenêtre.
        if ((e.target as HTMLElement).closest('button, .choices, .hud, .modal-backdrop')) return
        next()
      }}
    >
      <div className="stage">
        <Office decor={patient.decor} clock={clock.total} shelf={shelf} viewBox={portrait ? '430 170 740 620' : undefined}>
          {speakerIds.map((id, i) => (
            <Character
              key={id}
              look={patient.characters[id].look}
              mood={moods[id] ?? 'neutre'}
              talking={speaking === id && !fullyTyped}
              flip={speakerIds.length === 2 && i === 1}
              dim={!!speaking && speaking !== id}
              x={positions[i]}
              y={592}
              scale={1.3}
            />
          ))}
        </Office>
        <SceneOverlay scene={scene} />
      </div>

      {/* ── HUD haut ── */}
      <header className="hud">
        <div className="hud-left">
          <div className="clock-card" title="Heure de la séance">
            <span className="clock-time">{clock.label}</span>
            <span className="clock-sub">séance : {st.minutes} min</span>
          </div>
          <div className={`gauges ${hideGauges ? 'hidden-gauges' : ''}`}>
            {GAUGE_IDS.map((g) => (
              <div key={g} className={`gauge gauge-${g}`} title={GAUGE_LABELS[g]}>
                <GaugeIcon id={g} />
                <div className="gauge-bar">
                  <div className="gauge-fill" style={{ width: hideGauges && g !== 'patience' ? '50%' : `${st.gauges[g]}%` }} />
                </div>
                <span className="gauge-label">{GAUGE_LABELS[g]}</span>
                {!hideGauges &&
                  deltas
                    .filter((d) => d.g === g)
                    .map((d) => (
                      <span key={d.id} className={`delta ${d.v > 0 ? 'pos' : 'neg'}`}>
                        {d.v > 0 ? '+' : ''}
                        {d.v}
                      </span>
                    ))}
              </div>
            ))}
            {hideGauges && <div className="gauge-mask">Mode experte : fiez-vous à votre intuition</div>}
          </div>
        </div>
        <ol className="phases">
          {PHASES.map((p, i) => {
            const cur = PHASES.findIndex((x) => x.id === phase)
            return (
              <li key={p.id} className={i < cur ? 'done' : i === cur ? 'current' : ''}>
                <span className="dot">{i + 1}</span>
                <span className="ph-label">{p.label}</span>
              </li>
            )
          })}
        </ol>
        <div className="hud-right">
          <button className={`icon-btn notebook-btn ${newClue ? 'pulse' : ''}`} onClick={() => setNotebook(true)} title="Carnet (C)">
            <span>📓</span>
            <span className="badge">
              {st.clues.length}/{Object.keys(patient.clues).length}
            </span>
          </button>
          <button className="icon-btn" onClick={() => setMenu(true)} title="Pause (Échap)">
            ⏸
          </button>
        </div>
      </header>

      {newClue && <div className="clue-toast">✍️ Nouvel indice noté dans le carnet</div>}

      {/* ── Dialogue ── */}
      {line && (
        <div
          className={`dialogue speaker-${line.s === 'psy' ? 'psy' : line.s === 'narr' ? 'narr' : 'patient'}`}
          style={{ ['--tail' as string]: tail }}
          key={`${st.nodeId}-${lineIdx}`}
        >
          {line.s !== 'narr' && (
            <div
              className="nametag"
              style={{ background: line.s === 'psy' ? '#3D405B' : patient.characters[line.s]?.color }}
            >
              {line.s === 'psy' ? psyName : patient.characters[line.s]?.name}
            </div>
          )}
          <p className="dialogue-text">
            {line.t.slice(0, typed)}
            <span className="ghost">{line.t.slice(typed)}</span>
          </p>
          {fullyTyped ? (
            <span className="next-arrow">
              {st.history.length < 2 ? 'Touchez pour continuer ' : 'Suite '}▼
            </span>
          ) : (
            <span className="typing-dots" aria-hidden>
              •••
            </span>
          )}
        </div>
      )}

      {/* ── Choix ── */}
      {atChoices && (
        <div className="choices">
          <div className="choices-title">
            <span>À vous : choisissez une réponse</span>
          </div>
          <div className="cards">
            {choices.map((c, i) => (
              <button
                key={c.t}
                className={`card ${choosing === i ? 'chosen' : choosing !== null ? 'discarded' : ''}`}
                style={{ ['--i' as string]: i, ['--n' as string]: choices.length }}
                onClick={() => pick(c, i)}
              >
                <span className="card-letter">{'ABCD'[i]}</span>
                <span className="card-text">{c.t}</span>
                {difficulty === 'douce' && (
                  <span className="card-hint">
                    {TAG_HINT[c.tag]} {TAG_LABELS[c.tag]}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}

      {notebook && <Notebook patient={patient} st={st} onClose={() => setNotebook(false)} />}

      {menu && (
        <div className="modal-backdrop" onClick={() => setMenu(false)}>
          <div className="pause paper" onClick={(e) => e.stopPropagation()}>
            <h2>Pause café ☕</h2>
            <p>Le patient attend poliment. Il regarde la plante.</p>
            <button className="btn primary" onClick={() => setMenu(false)}>
              Reprendre la séance
            </button>
            <button className="btn" onClick={onQuit}>
              Écourter la séance (retour à l’agenda)
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function usePortrait() {
  const q = '(max-aspect-ratio: 1/1)'
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches)
  useEffect(() => {
    const mq = window.matchMedia(q)
    const on = () => setM(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return m
}

function SceneOverlay({ scene }: { scene: SceneEffect | null }) {
  if (!scene) return null
  if (scene === 'paper-plane')
    return (
      <div className="fx fx-plane">
        <svg viewBox="0 0 60 40" width="90">
          <path d="M2 20 L58 4 L30 38 L26 24 Z" fill="#fff" stroke="#2B2230" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 24 L58 4" stroke="#2B2230" strokeWidth="2" />
        </svg>
      </div>
    )
  if (scene === 'hearts')
    return (
      <div className="fx fx-hearts">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} style={{ left: `${30 + i * 5}%`, animationDelay: `${i * 0.12}s` }}>
            ♥
          </span>
        ))}
      </div>
    )
  if (scene === 'confetti')
    return (
      <div className="fx fx-confetti">
        {Array.from({ length: 28 }).map((_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 7) * 0.08}s`, background: ['#E07A5F', '#F2CC8F', '#81B29A', '#3D405B', '#8E5BA8'][i % 5] }} />
        ))}
      </div>
    )
  if (scene === 'rain') return <div className="fx fx-rain" />
  if (scene === 'pigeon')
    return (
      <div className="fx fx-pigeon">
        <span>🕊️</span>
      </div>
    )
  return <div className={`fx fx-${scene}`} />
}

function Notebook({ patient, st, onClose }: { patient: Patient; st: ConsultState; onClose: () => void }) {
  const all = Object.entries(patient.clues)
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="notebook" onClick={(e) => e.stopPropagation()}>
        <div className="nb-page nb-left">
          <h3>Dossier</h3>
          <p className="nb-name">{patient.name}</p>
          <p className="nb-meta">
            {patient.age} · {patient.job}
          </p>
          <p className="nb-motif">{patient.motif}</p>
          <ul className="nb-file">
            {patient.file.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <div className="nb-page nb-right">
          <h3>Mes notes</h3>
          <ul className="nb-clues">
            {all.map(([id, text]) =>
              st.clues.includes(id) ? (
                <li key={id} className="found">
                  {text}
                </li>
              ) : (
                <li key={id} className="missing">
                  ? ? ?
                </li>
              ),
            )}
          </ul>
          <p className="nb-hint">Les indices se découvrent en écoutant, en questionnant… ou en se taisant.</p>
          <button className="btn small" onClick={onClose}>
            Fermer le carnet
          </button>
        </div>
      </div>
    </div>
  )
}
