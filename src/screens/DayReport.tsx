import { CALENDAR, lastDayOfWeek } from '../data/calendar'
import { PATIENT_BY_ID } from '../data/patients'
import { fatigueLabel, type SaveData } from '../engine/progression'
import { Portrait } from '../ui/Portrait'

const EVENINGS = [
  [25, 'Ce soir : un bon livre, une tisane, et vous ne répondez à aucune question commençant par « Et toi, ça va ? ».'],
  [45, 'Ce soir : vous écoutez votre conjoint raconter sa journée et vous vous retenez de dire « Et qu’avez-vous ressenti ? ».'],
  [65, 'Ce soir : vous parlez au chat. Le chat ne répond pas. C’est reposant, quelqu’un qui ne répond pas.'],
  [85, 'Ce soir : bain, plaid, série coréenne. Personne n’a le droit de vous parler de ses poubelles.'],
  [101, 'Ce soir : vous vous allongez sur votre propre canapé et vous vous demandez « depuis quand ça dure ? ». Depuis ce matin 9 h.'],
] as const

export function DayReport({ save, dayId, onClose, onWeekReport }: { save: SaveData; dayId: string; onClose: () => void; onWeekReport: (week: number) => void }) {
  const day = CALENDAR.find((d) => d.id === dayId)!
  const report = save.dayReports[dayId]
  const results = (save.dayResults[dayId] ?? []).filter((r, i, arr) => arr.findIndex((x) => x.patientId === r.patientId) === i)
  const evening = EVENINGS.find(([max]) => report.fatigue < max)![1]
  const endOfWeek = lastDayOfWeek(day.week).id === dayId
  const next = endOfWeek ? undefined : CALENDAR[CALENDAR.findIndex((d) => d.id === dayId) + 1]

  return (
    <div className="day-screen">
      <div className="day-card paper">
        <p className="report-kicker">Fin de journée</p>
        <h1>
          {day.label} {day.date}
        </h1>
        <div className="day-patients">
          {results.map((r) => (
            <div key={r.patientId} className="day-patient">
              <Portrait patient={PATIENT_BY_ID[r.patientId]} size={70} mood={r.stars >= 2 ? 'content' : 'neutre'} />
              <span className="stars">
                {'★'.repeat(r.stars)}
                {'☆'.repeat(3 - r.stars)}
              </span>
            </div>
          ))}
        </div>
        <div className="day-stats">
          <div>
            <b>{report.patients}</b>
            <span>séances</span>
          </div>
          <div>
            <b>{report.stars}</b>
            <span>étoiles</span>
          </div>
          <div>
            <b>{report.fatigue}%</b>
            <span>fatigue</span>
          </div>
        </div>
        <div className="fatigue big">
          <div className="fatigue-bar">
            <div className="fatigue-fill" style={{ width: `${report.fatigue}%` }} />
          </div>
          <p className="fatigue-label">
            <em>{fatigueLabel(report.fatigue)}</em>
          </p>
        </div>
        <p className="evening">{evening}</p>
        {next ? (
          <p className="next-day">
            📅 <b>{next.label}</b> est maintenant ouvert dans l’agenda.
          </p>
        ) : (
          <p className="next-day">🎉 C’était le dernier jour de la semaine {day.week} !</p>
        )}
        {endOfWeek ? (
          <button className="btn primary big" onClick={() => onWeekReport(day.week)}>
            Voir le bilan de la semaine →
          </button>
        ) : (
          <button className="btn primary big" onClick={onClose}>
            Rentrer à la maison
          </button>
        )}
      </div>
    </div>
  )
}
