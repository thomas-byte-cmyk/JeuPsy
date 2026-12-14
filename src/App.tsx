import { useCallback, useEffect, useState } from 'react'
import type { Patient } from './engine/types'
import { getEnding, type ConsultState } from './engine/consultation'
import { buildResult, eraseSave, firstVisitOf, isDone, loadSave, newSave, previousEnding, recordConsultation, writeSave, type SaveData } from './engine/progression'
import { setSound } from './audio'
import { PATIENT_BY_ID } from './data/patients'
import { Title } from './screens/Title'
import { Agenda } from './screens/Agenda'
import { Consultation } from './screens/Consultation'
import { Bilan } from './screens/Bilan'
import { DayReport } from './screens/DayReport'
import { WeekReport } from './screens/WeekReport'
import { Finale } from './screens/Finale'
import { Achievements, Options } from './screens/Extras'

type Screen =
  | { id: 'title' }
  | { id: 'agenda' }
  | { id: 'consult'; patient: Patient; time: string; key: number; replay: boolean }
  | { id: 'bilan'; patient: Patient; time: string; st: ConsultState; unlocked: string[]; dayCompleted: string | null }
  | { id: 'day'; dayId: string }
  | { id: 'week'; week: number }
  | { id: 'finale' }
  | { id: 'achievements'; from: 'title' | 'agenda' }
  | { id: 'options' }

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave())
  const [screen, setScreen] = useState<Screen>({ id: 'title' })
  const [fade, setFade] = useState(false)

  useEffect(() => writeSave(save), [save])
  useEffect(() => setSound(save.sound), [save.sound])

  /** transition en fondu entre écrans */
  const go = useCallback((s: Screen) => {
    setFade(true)
    setTimeout(() => {
      setScreen(s)
      setFade(false)
      window.scrollTo(0, 0)
    }, 260)
  }, [])

  const startConsult = (patient: Patient, time: string) =>
    go({ id: 'consult', patient, time, key: Date.now(), replay: isDone(save, patient.id) })

  const endConsult = (patient: Patient, time: string, replay: boolean) => (st: ConsultState) => {
    const ending = getEnding(patient, st.endingId!)
    const result = buildResult(st, ending.kind, ending.stars, Object.keys(patient.clues).length, replay, ending.reward)
    const { save: next, unlocked, dayCompleted } = recordConsultation(save, result)
    setSave(next)
    setTimeout(() => go({ id: 'bilan', patient, time, st, unlocked, dayCompleted }), 500)
  }

  let content
  switch (screen.id) {
    case 'title':
      content = (
        <Title
          hasProgress={save.totals.consultations > 0}
          onPlay={() => go({ id: 'agenda' })}
          onAchievements={() => go({ id: 'achievements', from: 'title' })}
          onOptions={() => go({ id: 'options' })}
        />
      )
      break
    case 'agenda':
      content = (
        <Agenda
          save={save}
          onStart={startConsult}
          onBack={() => go({ id: 'title' })}
          onAchievements={() => go({ id: 'achievements', from: 'agenda' })}
          onDayReport={(dayId) => go({ id: 'day', dayId })}
          onWeekReport={(week) => go({ id: 'week', week })}
          onDismissIntro={() => setSave((s) => ({ ...s, seenIntro: true }))}
        />
      )
      break
    case 'consult':
      content = (
        <Consultation
          key={screen.key}
          patient={screen.patient}
          slotTime={screen.time}
          difficulty={save.difficulty}
          psyName={save.psyName}
          textSpeed={save.textSpeed}
          shelf={save.rewards.map((r) => r.icon)}
          previousEnding={previousEnding(save, screen.patient.id)}
          firstVisit={firstVisitOf(save, screen.patient, (id, e) => {
            const base = PATIENT_BY_ID[id]
            return base ? getEnding(base, e) : undefined
          })}
          onEnd={endConsult(screen.patient, screen.time, screen.replay)}
          onQuit={() => go({ id: 'agenda' })}
        />
      )
      break
    case 'bilan':
      content = (
        <Bilan
          patient={screen.patient}
          st={screen.st}
          ending={getEnding(screen.patient, screen.st.endingId!)}
          unlocked={screen.unlocked}
          dayCompleted={screen.dayCompleted}
          onAgenda={() => go({ id: 'agenda' })}
          onReplay={() => startConsult(screen.patient, screen.time)}
          onDayReport={() => go({ id: 'day', dayId: screen.dayCompleted! })}
        />
      )
      break
    case 'day':
      content = (
        <DayReport
          save={save}
          dayId={screen.dayId}
          onClose={() => go({ id: 'agenda' })}
          onWeekReport={(week) => go({ id: 'week', week })}
        />
      )
      break
    case 'week':
      content = (
        <WeekReport
          save={save}
          week={screen.week}
          onClose={() => go({ id: 'agenda' })}
          onNextWeek={() => go({ id: 'agenda' })}
          onFinale={() => go({ id: 'finale' })}
        />
      )
      break
    case 'finale':
      content = <Finale save={save} onClose={() => go({ id: 'agenda' })} />
      break
    case 'achievements':
      content = <Achievements save={save} onBack={() => go({ id: screen.from })} />
      break
    case 'options':
      content = (
        <Options
          save={save}
          onChange={(patch) => setSave((s) => ({ ...s, ...patch }))}
          onReset={() => {
            eraseSave()
            setSave(newSave())
            go({ id: 'title' })
          }}
          onBack={() => go({ id: 'title' })}
        />
      )
      break
  }

  return <div className={`app ${fade ? 'fading' : ''}`}>{content}</div>
}
