import { useState } from 'react'
import { CALENDAR, COMING_SOON, WEEKS } from '../data/calendar'
import { PATIENT_BY_ID, PATIENTS } from '../data/patients'
import { ACHIEVEMENTS } from '../data/achievements'
import { computeFatigue, fatigueLabel, isDayDone, isDayUnlocked, isDone, type SaveData } from '../engine/progression'
import type { Patient } from '../engine/types'
import { Portrait } from '../ui/Portrait'
import { sfx } from '../audio'
import { GIFT } from '../data/config'

interface Props {
  save: SaveData
  onStart: (patient: Patient, time: string) => void
  onBack: () => void
  onAchievements: () => void
  onDayReport: (dayId: string) => void
  onWeekReport: (week: number) => void
  onDismissIntro: () => void
}

const DIFF = ['', 'Facile', 'Délicat', 'Corsé']

const QUOTES = [
  '« Le silence est d’or. Surtout facturé 60 €. »',
  '« On ne sort jamais vraiment les poubelles. On les déplace. » — proverbe de cabinet',
  '« Et vous, qu’en pensez-vous ? » — la phrase qui marche aussi au dîner',
  '« Un ficus bien arrosé vaut mieux que deux interprétations sauvages. »',
  '« Le désir, c’est comme le Wi-Fi : parfois il faut juste se rapprocher. »',
  '« Tout ce que vous direz pourra être reformulé. »',
  '« Rappel : la boîte de mouchoirs n’est pas un objet décoratif. »',
]

export function Agenda({ save, onStart, onBack, onAchievements, onDayReport, onWeekReport, onDismissIntro }: Props) {
  const firstOpen = CALENDAR.findIndex((_, i) => isDayUnlocked(save, i) && !isDayDone(save, i))
  const [day, setDay] = useState(firstOpen === -1 ? CALENDAR.length - 1 : firstOpen)
  const [dossier, setDossier] = useState<{ p: Patient; time: string } | null>(null)
  const d = CALENDAR[day]
  const totalEndings = PATIENTS.reduce((a, p) => a + Object.keys(p.endings).length, 0)
  const foundEndings = Object.values(save.records).reduce((a, r) => a + r.endings.filter((e) => e !== 'craquage').length, 0)
  const dayFatigue = computeFatigue(save.dayResults[d.id] ?? [])
  const unlockedAch = Object.keys(save.achievements).length

  return (
    <div className="agenda-screen">
      <button className="btn back" onClick={onBack}>
        ← Accueil
      </button>
      <div className="planner">
        {/* PAGE GAUCHE */}
        <section className="page left">
          {WEEKS.length > 1 && (
            <div className="week-tabs">
              {WEEKS.map((w) => {
                const first = CALENDAR.findIndex((c) => c.week === w)
                const unlocked = isDayUnlocked(save, first)
                return (
                  <button
                    key={w}
                    className={`week-tab ${d.week === w ? 'active' : ''} ${unlocked ? '' : 'locked'}`}
                    onClick={() => {
                      if (!unlocked) return
                      sfx.page()
                      const open = CALENDAR.findIndex((c, i) => c.week === w && !isDayDone(save, i))
                      setDay(open === -1 ? first : open)
                    }}
                    title={unlocked ? `Semaine ${w}` : 'Terminez la semaine précédente'}
                  >
                    {unlocked ? `Semaine ${w}` : `🔒 Semaine ${w}`}
                  </button>
                )
              })}
            </div>
          )}
          <div className="tabs">
            {CALENDAR.map((c, i) => {
              if (c.week !== d.week) return null
              const unlocked = isDayUnlocked(save, i)
              return (
                <button
                  key={c.id}
                  className={`tab ${i === day ? 'active' : ''} ${unlocked ? '' : 'locked'} ${isDayDone(save, i) ? 'done' : ''}`}
                  onClick={() => {
                    if (!unlocked) return
                    sfx.page()
                    setDay(i)
                  }}
                  title={unlocked ? c.label : 'Terminez la journée précédente'}
                >
                  {unlocked ? c.label : '🔒'}
                </button>
              )
            })}
          </div>
          <h2 className="day-title">
            {d.label} <span>{d.date}</span>
          </h2>
          <ul className="slots">
            {d.slots.map((s) => {
              const p = PATIENT_BY_ID[s.patientId]
              const rec = save.records[p.id]
              const done = isDone(save, p.id)
              return (
                <li key={s.patientId}>
                  <button
                    className={`slot ${done ? 'done' : ''}`}
                    onClick={() => {
                      sfx.click()
                      setDossier({ p, time: s.time })
                    }}
                  >
                    <span className="slot-time">{s.time}</span>
                    <Portrait patient={p} size={58} mood={done ? 'content' : 'neutre'} />
                    <span className="slot-info">
                      <strong>{p.name}</strong>
                      <em>{p.archetype}</em>
                      <span className="slot-diff">
                        {'●'.repeat(p.difficulty)}
                        {'○'.repeat(3 - p.difficulty)} {DIFF[p.difficulty]}
                      </span>
                    </span>
                    <span className="slot-status">
                      {done ? (
                        <>
                          <span className="stars">{'★'.repeat(rec.bestStars)}{'☆'.repeat(3 - rec.bestStars)}</span>
                          <span className="endings-count">
                            {rec.endings.filter((e) => e !== 'craquage').length}/{Object.keys(p.endings).length} fins
                          </span>
                        </>
                      ) : (
                        <span className="todo">À recevoir</span>
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          {isDayDone(save, day) && save.dayReports[d.id] && (
            <button className="btn small" onClick={() => onDayReport(d.id)}>
              📋 Revoir le bilan de la journée
            </button>
          )}
          {CALENDAR.every((c, i) => c.week !== d.week || isDayDone(save, i)) && (
            <button className="btn small" onClick={() => onWeekReport(d.week)}>
              🏁 Bilan de la semaine {d.week}
            </button>
          )}
          <blockquote className="quote">
            <span>Pensée du jour</span>
            {QUOTES[(day + save.totals.consultations) % QUOTES.length]}
          </blockquote>
          {save.seenIntro ? null : (
            <div className="sticky intro-note">
              <button className="close" onClick={onDismissIntro} aria-label="Fermer">
                ×
              </button>
              <p>
                <strong>Mot de la secrétaire :</strong> Bonjour {GIFT.psyName} ! Les patients de la semaine sont notés ici. Cliquez sur un nom pour lire le
                dossier.
              </p>
              <p>
                Pendant la séance, surveillez vos 5 jauges : <b>confiance</b>, <b>bien-être</b>, <b>compréhension</b>, <b>alliance</b>… et
                votre <b>patience</b> (la tasse de café). Si elle tombe à zéro, c’est vous qui craquez.
              </p>
              <p>Petit rappel : la réponse la plus brillante n’est pas toujours la meilleure. Parfois, il suffit d’écouter.</p>
              <p className="keys">Astuces : cliquez (ou Espace) pour avancer, touches 1 à 4 pour répondre, C pour le carnet de notes.</p>
            </div>
          )}
        </section>

        {/* PAGE DROITE */}
        <section className="page right">
          <h3>La psy du jour</h3>
          <div className="fatigue">
            <div className="fatigue-bar">
              <div className="fatigue-fill" style={{ width: `${dayFatigue}%` }} />
            </div>
            <p className="fatigue-label">
              Fatigue : {dayFatigue}% — <em>{fatigueLabel(dayFatigue)}</em>
            </p>
          </div>
          <div className="stats">
            <div>
              <b>{save.totals.consultations}</b>
              <span>séances</span>
            </div>
            <div>
              <b>
                {foundEndings}/{totalEndings}
              </b>
              <span>fins vues</span>
            </div>
            <button className="stat-btn" onClick={onAchievements}>
              <b>
                {unlockedAch}/{ACHIEVEMENTS.length}
              </b>
              <span>succès 🏅</span>
            </button>
          </div>
          <h3>Étagère des souvenirs</h3>
          {save.rewards.length === 0 ? (
            <p className="empty">Vide pour l’instant. Les patients ont parfois des façons… originales de dire merci.</p>
          ) : (
            <ul className="shelf-list">
              {save.rewards.map((r) => (
                <li key={r.name} title={r.desc}>
                  <span className="shelf-icon">{r.icon}</span>
                  <span>
                    <strong>{r.name}</strong>
                    <small>{r.desc}</small>
                  </span>
                </li>
              ))}
            </ul>
          )}
          {COMING_SOON.length > 0 && (
            <>
          <h3>Liste d’attente</h3>
          <div className="waiting">
            {COMING_SOON.map((c, i) => (
              <div key={c.name} className="sticky small" style={{ ['--r' as string]: `${(i % 2 ? 2 : -2) + i * 0.5}deg` }}>
                <strong>{c.name}</strong> — {c.archetype}
                <small>{c.motif}</small>
              </div>
            ))}
          </div>
            </>
          )}
        </section>
      </div>

      {dossier && (
        <div className="modal-backdrop" onClick={() => setDossier(null)}>
          <div className="dossier paper" onClick={(e) => e.stopPropagation()}>
            <div className="dossier-tab">Dossier patient</div>
            <div className="dossier-head">
              <Portrait patient={dossier.p} size={110} />
              <div>
                <h2>{dossier.p.name}</h2>
                <p className="meta">
                  {dossier.p.age} · {dossier.p.job}
                </p>
                <p className="archetype">« {dossier.p.archetype} »</p>
                <p className="slot-diff">
                  Difficulté : {'●'.repeat(dossier.p.difficulty)}
                  {'○'.repeat(3 - dossier.p.difficulty)} {DIFF[dossier.p.difficulty]}
                </p>
              </div>
            </div>
            <p className="motif">
              <b>Motif noté par la secrétaire :</b> {dossier.p.motif}
            </p>
            <ul className="file">
              {dossier.p.file.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {save.records[dossier.p.id] && (
              <p className="already">
                Déjà reçu {save.records[dossier.p.id].plays} fois. Fins découvertes :{' '}
                {save.records[dossier.p.id].endings.filter((e) => e !== 'craquage').length}/{Object.keys(dossier.p.endings).length}.
              </p>
            )}
            <div className="dossier-actions">
              <button className="btn" onClick={() => setDossier(null)}>
                Plus tard
              </button>
              <button
                className="btn primary"
                onClick={() => {
                  sfx.door()
                  onStart(dossier.p, dossier.time)
                }}
              >
                {save.records[dossier.p.id] ? 'Recevoir à nouveau' : 'Faire entrer le patient'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
