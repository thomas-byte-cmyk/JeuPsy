import { CALENDAR, WEEKS } from '../data/calendar'
import { PATIENT_BY_ID } from '../data/patients'
import { getEnding } from '../engine/consultation'
import { previousEnding, type SaveData } from '../engine/progression'
import { Portrait } from '../ui/Portrait'

/** Titre honorifique de la psy selon les étoiles de la semaine. */
function rank(ratio: number) {
  if (ratio >= 0.9) return { title: 'Légende du ficus', desc: 'On parle de vous dans les salles d’attente de toute la Loire. Le ficus aussi est fier.' }
  if (ratio >= 0.7) return { title: 'Oreille d’or', desc: 'Vous avez entendu ce que personne ne disait. Même le pigeon.' }
  if (ratio >= 0.5) return { title: 'Psy de confiance', desc: 'Des progrès partout, quelques chaussettes dépareillées. C’est la vie.' }
  if (ratio >= 0.3) return { title: 'Stagiaire prometteuse', desc: 'Beaucoup de fins… inattendues. Vos patients s’en souviendront. Longtemps.' }
  return { title: 'Psy en vacances (dans sa tête)', desc: 'Cette semaine, c’est vous qui auriez eu besoin d’un rendez-vous.' }
}

/** Écran de fin de semaine : ce que deviennent les patients, et le mot de la fin. */
export function WeekReport({
  save,
  week,
  onClose,
  onNextWeek,
  onFinale,
}: {
  save: SaveData
  week: number
  onClose: () => void
  onNextWeek?: () => void
  onFinale?: () => void
}) {
  const days = CALENDAR.filter((d) => d.week === week)
  const patients = days.flatMap((d) => d.slots.map((s) => PATIENT_BY_ID[s.patientId]))
  const rows = patients.map((p) => {
    const endingId = previousEnding(save, p.id)
    const ending = endingId ? getEnding(p, endingId) : undefined
    return { p, ending, best: save.records[p.id]?.bestStars ?? 0 }
  })
  const stars = rows.reduce((a, r) => a + r.best, 0)
  const max = rows.length * 3
  const r = rank(stars / max)
  const isLast = week === WEEKS[WEEKS.length - 1]

  return (
    <div className="day-screen week-screen">
      <div className="day-card paper week-card">
        <p className="report-kicker">Fin de la semaine {week}</p>
        <h1>Le cabinet ferme ses volets</h1>
        <div className="week-rank">
          <span className="week-rank-label">Votre titre de la semaine</span>
          <strong>{r.title}</strong>
          <em>{r.desc}</em>
          <span className="stars big">
            {stars} / {max} ★
          </span>
        </div>
        <h2 className="week-sub">Des nouvelles de vos patients</h2>
        <ul className="week-list">
          {rows.map(({ p, ending, best }) => (
            <li key={p.id}>
              <Portrait patient={p} size={52} mood={best >= 2 ? 'content' : 'neutre'} />
              <span className="week-info">
                <strong>{p.name}</strong>
                <em>{ending ? (ending.title.startsWith('«') ? ending.title : `« ${ending.title} »`) : 'Pas encore reçu'}</em>
              </span>
              <span className="week-reward" title={ending?.reward?.name}>
                {ending?.reward?.icon ?? ''}
              </span>
              <span className="stars">
                {'★'.repeat(best)}
                {'☆'.repeat(3 - best)}
              </span>
            </li>
          ))}
        </ul>
        <div className="day-stats">
          <div>
            <b>{save.totals.consultations}</b>
            <span>séances en tout</span>
          </div>
          <div>
            <b>{save.totals.silences}</b>
            <span>silences</span>
          </div>
          <div>
            <b>{save.totals.craquages}</b>
            <span>craquages</span>
          </div>
        </div>
        {isLast ? (
          <p className="next-day">
            🥂 Le cabinet est fermé… mais il y a de la lumière. On dirait que quelqu’un a apporté une galette.
          </p>
        ) : (
          <p className="next-day">
            📅 La semaine {week + 1} est ouverte dans l’agenda. Certains visages vont vous sembler familiers…
          </p>
        )}
        <div className="week-actions">
          {isLast && onFinale ? (
            <button className="btn primary big" onClick={onFinale}>
              👑 Rejoindre la galette du cabinet
            </button>
          ) : !isLast && onNextWeek ? (
            <button className="btn primary big" onClick={onNextWeek}>
              Semaine {week + 1} →
            </button>
          ) : (
            <button className="btn primary big" onClick={onClose}>
              Retour au cabinet
            </button>
          )}
          {isLast && onFinale && (
            <button className="btn" onClick={onClose}>
              Retour au cabinet
            </button>
          )}
          {isLast && <p className="replay-hint">Toutes les séances restent rejouables pour découvrir les autres fins.</p>}
        </div>
      </div>
    </div>
  )
}
