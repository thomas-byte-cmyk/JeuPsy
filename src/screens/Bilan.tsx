import { useEffect, useState } from 'react'
import type { Ending, Patient } from '../engine/types'
import { GAUGE_IDS, GAUGE_LABELS, styleProfile, TAG_LABELS, type ConsultState } from '../engine/consultation'
import { ACHIEVEMENTS } from '../data/achievements'
import { Portrait } from '../ui/Portrait'
import { GaugeIcon } from '../ui/GaugeIcon'
import { sfx } from '../audio'

interface Props {
  patient: Patient
  st: ConsultState
  ending: Ending
  unlocked: string[]
  dayCompleted: string | null
  onAgenda: () => void
  onReplay: () => void
  onDayReport: () => void
}

const STAMP: Record<Ending['kind'], { label: string; cls: string }> = {
  reussite: { label: 'Réussite', cls: 'ok' },
  progres: { label: 'En progrès', cls: 'mid' },
  rate: { label: 'À côté', cls: 'ko' },
  gene: { label: 'Gênant', cls: 'gene' },
  inattendu: { label: 'Inattendu', cls: 'odd' },
}

export function Bilan({ patient, st, ending, unlocked, dayCompleted, onAgenda, onReplay, onDayReport }: Props) {
  const [stamped, setStamped] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => {
      setStamped(true)
      sfx.stamp()
    }, 900)
    const t2 = unlocked.length ? setTimeout(() => sfx.chime(), 1700) : undefined
    return () => {
      clearTimeout(t)
      if (t2) clearTimeout(t2)
    }
  }, [unlocked.length])

  const profile = styleProfile(st)
  const stamp = STAMP[ending.kind]
  const totalClues = Object.keys(patient.clues).length

  return (
    <div className="bilan-screen">
      <div className="report paper">
        <header className="report-head">
          <div>
            <p className="report-kicker">Compte-rendu de séance</p>
            <h1>{ending.title}</h1>
            <p className="report-patient">
              {patient.name} · {patient.archetype} · {st.minutes} minutes
            </p>
          </div>
          <Portrait patient={patient} size={90} mood={ending.stars >= 2 ? 'content' : 'neutre'} />
        </header>

        <div className={`stamp ${stamp.cls} ${stamped ? 'in' : ''}`}>{stamp.label}</div>

        <div className="report-stars" aria-label={`${ending.stars} étoiles sur 3`}>
          {[0, 1, 2].map((i) => (
            <span key={i} className={i < ending.stars ? 'on' : ''} style={{ animationDelay: `${1.2 + i * 0.2}s` }}>
              ★
            </span>
          ))}
        </div>

        <section className="report-text">
          {ending.text.map((p, i) => (
            <p key={i} style={{ animationDelay: `${0.3 + i * 0.25}s` }}>
              {p}
            </p>
          ))}
        </section>

        <div className="report-grid">
          <section>
            <h3>Diagnostic (très) officiel</h3>
            <p className="diagnosis">{ending.diagnosis}</p>
            <h3>Règlement</h3>
            <p className="invoice">{ending.invoice}</p>
          </section>
          <section>
            <h3>Jauges en fin de séance</h3>
            <ul className="final-gauges">
              {GAUGE_IDS.map((g) => (
                <li key={g} className={`gauge-${g}`}>
                  <GaugeIcon id={g} />
                  <span>{GAUGE_LABELS[g]}</span>
                  <div className="gauge-bar">
                    <div className="gauge-fill" style={{ width: `${st.gauges[g]}%` }} />
                  </div>
                  <b>{st.gauges[g]}</b>
                </li>
              ))}
            </ul>
            <h3>Votre style</h3>
            <div className="style-chips">
              {profile.map((p) => (
                <span key={p.tag} className={`chip tag-${p.tag}`}>
                  {TAG_LABELS[p.tag]} {p.pct}%
                </span>
              ))}
            </div>
            <p className="clues-found">
              Indices découverts : <b>{st.clues.length}</b> / {totalClues}
            </p>
          </section>
        </div>

        {ending.reward && (
          <div className="reward">
            <span className="reward-icon">{ending.reward.icon}</span>
            <div>
              <p className="reward-kicker">Ajouté à l’étagère des souvenirs</p>
              <strong>{ending.reward.name}</strong>
              <p>{ending.reward.desc}</p>
            </div>
          </div>
        )}

        {unlocked.length > 0 && (
          <div className="unlocked">
            {unlocked.map((id) => {
              const a = ACHIEVEMENTS.find((x) => x.id === id)!
              return (
                <div key={id} className="achievement-pop">
                  <span className="ach-icon">{a.icon}</span>
                  <div>
                    <small>Succès débloqué</small>
                    <strong>{a.title}</strong>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        <footer className="report-actions">
          <button className="btn" onClick={onReplay}>
            🔁 On va reprendre depuis le début
          </button>
          {dayCompleted ? (
            <button className="btn primary" onClick={onDayReport}>
              Fin de journée →
            </button>
          ) : (
            <button className="btn primary" onClick={onAgenda}>
              Retour à l’agenda →
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}
