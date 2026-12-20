import { useEffect, useMemo, useRef, useState } from 'react'
import { Office } from '../art/Office'
import { Character } from '../art/Character'
import { GIFT, PSY_LOOK } from '../data/config'
import { FINALE_FEVE, FINALE_GUESTS, FINALE_INTRO } from '../data/finale'
import { PATIENT_BY_ID } from '../data/patients'
import { previousEnding, type SaveData } from '../engine/progression'
import { Portrait } from '../ui/Portrait'
import type { Patient } from '../engine/types'

type Step = { kind: 'narr'; text: string } | { kind: 'guest'; patient: Patient; who: string; text: string } | { kind: 'feve'; text: string }

/** Le grand final : la galette du cabinet. Tap n'importe où pour avancer. */
export function Finale({ save, onClose }: { save: SaveData; onClose: () => void }) {
  const steps = useMemo<Step[]>(() => {
    const s: Step[] = FINALE_INTRO.map((text) => ({ kind: 'narr', text }))
    for (const g of FINALE_GUESTS) {
      const patient = PATIENT_BY_ID[g.patientId]
      if (!patient) continue
      const ending = previousEnding(save, g.patientId)
      const text = (ending && g.lines[ending]) || g.lines['*']
      s.push({ kind: 'guest', patient, who: g.who, text })
    }
    FINALE_FEVE.forEach((text) => s.push({ kind: 'feve', text }))
    return s
  }, [save])

  const [i, setI] = useState(0)
  const last = useRef(0)
  const done = i >= steps.length
  const step = steps[Math.min(i, steps.length - 1)]

  const advance = () => {
    const now = Date.now()
    if (now - last.current < 280) return // anti double-tap
    last.current = now
    if (!done) setI((n) => n + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') advance()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const crowned = step.kind === 'feve' && i >= steps.length - 2

  return (
    <div className="finale-screen" onClick={done ? undefined : advance}>
      <div className="finale-bg">
        <Office decor={{ time: 'soir', accent: '#C8553D', seat: 'canape', props: ['pigeon'] }} clock={19 * 60 + 30} />
      </div>
      <div className="finale-garland" aria-hidden>
        {Array.from({ length: 14 }, (_, k) => (
          <span key={k} style={{ background: ['#E07A5F', '#F2CC8F', '#81B29A', '#8E5BA8'][k % 4] }} />
        ))}
      </div>
      {!done && (
        <p className="finale-kicker">
          👑 La galette du cabinet <small>Vendredi 8 janvier, 19 h 30</small>
        </p>
      )}

      {!done && (
        <>
          <div className="finale-stage" key={i}>
            {step.kind === 'guest' && <Portrait patient={step.patient} size={150} mood="content" />}
            {step.kind === 'feve' && (
              <svg className="portrait" viewBox="10 -20 180 180" width={150} height={150} aria-label={GIFT.psyName}>
                <Character look={PSY_LOOK} mood="content" x={100} y={270} />
                {crowned && (
                  <g className="finale-crown" transform="translate(64 -14)">
                    <path d="M0 30 L8 6 L20 22 L36 0 L52 22 L64 6 L72 30 Z" fill="#F2C14E" stroke="#2b2230" strokeWidth="3" strokeLinejoin="round" />
                    <circle cx="36" cy="18" r="4" fill="#D5533F" />
                  </g>
                )}
              </svg>
            )}
            {step.kind === 'narr' && <div className="finale-galette" aria-hidden>🥧</div>}
          </div>
          <div className={`dialogue ${step.kind === 'guest' ? '' : 'speaker-narr'}`}>
            {step.kind === 'guest' && (
              <span className="nametag" style={{ background: Object.values(step.patient.characters)[0].color }}>
                {step.who}
              </span>
            )}
            <p className="dialogue-text">{step.text}</p>
            <span className="next-arrow">Touchez pour continuer</span>
          </div>
          <div className="finale-dots" aria-hidden>
            {steps.map((_, k) => (
              <span key={k} className={k <= i ? 'on' : ''} />
            ))}
          </div>
        </>
      )}

      {done && (
        <div className="finale-end paper">
          <svg className="portrait" viewBox="10 -20 180 180" width={120} height={120} aria-hidden>
            <Character look={PSY_LOOK} mood="rire" x={100} y={270} />
            <g transform="translate(64 -14)">
              <path d="M0 30 L8 6 L20 22 L36 0 L52 22 L64 6 L72 30 Z" fill="#F2C14E" stroke="#2b2230" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="36" cy="18" r="4" fill="#D5533F" />
            </g>
          </svg>
          <h1>Reine du cabinet</h1>
          <div className="final-note">
            {GIFT.finalMessage.map((l, k) => (
              <p key={k}>{l}</p>
            ))}
            {GIFT.finalSignature && <p className="final-sign">— {GIFT.finalSignature} ♥</p>}
          </div>
          <div className="week-actions">
            <button className="btn primary big" onClick={onClose}>
              Retour au cabinet
            </button>
            <button className="btn" onClick={() => setI(0)}>
              Revoir la soirée
            </button>
            <p className="replay-hint">Les séances restent rejouables : d’autres fins changent ce que chacun dit à la galette.</p>
          </div>
        </div>
      )}
    </div>
  )
}
