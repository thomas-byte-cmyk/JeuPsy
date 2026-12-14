/**
 * Progression & sauvegarde (localStorage). Aucune logique de patient ici.
 */
import type { EndingKind, Reward, Tag } from './types'
import type { ConsultState, Difficulty } from './consultation'
import { CALENDAR } from '../data/calendar'
import { ACHIEVEMENTS } from '../data/achievements'

const KEY = 'docteur-petit-souci:save:v1'

export interface PatientRecord {
  plays: number
  bestStars: number
  endings: string[]
  bestClues: number
  /** dernière fin obtenue (pour que le patient se souvienne de sa dernière visite) */
  lastEnding?: string
}

export interface DayReport {
  dayId: string
  patients: number
  stars: number
  fatigue: number
}

export interface ConsultResult {
  patientId: string
  endingId: string
  kind: EndingKind
  stars: number
  minutes: number
  tags: Tag[]
  finalPatience: number
  clues: number
  totalClues: number
  flags: string[]
  replay: boolean
  difficulty: Difficulty
  reward?: Reward
}

export interface SaveData {
  version: 1
  psyName: string
  difficulty: Difficulty
  sound: boolean
  textSpeed: 'lente' | 'normale' | 'rapide'
  records: Record<string, PatientRecord>
  /** patients terminés dans la journée en cours (pour la fatigue) */
  dayResults: Record<string, ConsultResult[]>
  dayReports: Record<string, DayReport>
  achievements: Record<string, number>
  rewards: Array<Reward & { patientId: string }>
  totals: { consultations: number; silences: number; jugements: number; absurdes: number; craquages: number }
  seenIntro: boolean
}

export function newSave(): SaveData {
  return {
    version: 1,
    psyName: 'Marie',
    difficulty: 'normale',
    sound: true,
    textSpeed: 'normale',
    records: {},
    dayResults: {},
    dayReports: {},
    achievements: {},
    rewards: [],
    totals: { consultations: 0, silences: 0, jugements: 0, absurdes: 0, craquages: 0 },
    seenIntro: false,
  }
}

export function loadSave(): SaveData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return newSave()
    const data = JSON.parse(raw) as SaveData
    return { ...newSave(), ...data, totals: { ...newSave().totals, ...data.totals } }
  } catch {
    return newSave()
  }
}

export function writeSave(s: SaveData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(s))
  } catch {
    /* stockage indisponible (navigation privée) : on joue sans sauvegarde */
  }
}

export function eraseSave() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* rien */
  }
}

export const isDone = (s: SaveData, patientId: string) => (s.records[patientId]?.plays ?? 0) > 0

export function isDayDone(s: SaveData, dayIndex: number) {
  return CALENDAR[dayIndex].slots.every((slot) => isDone(s, slot.patientId))
}

export function isDayUnlocked(s: SaveData, dayIndex: number) {
  return dayIndex === 0 || isDayDone(s, dayIndex - 1)
}

export function dayOfPatient(patientId: string) {
  return CALENDAR.findIndex((d) => d.slots.some((sl) => sl.patientId === patientId))
}

/** Fatigue de la journée (0–100) : patience perdue + longueur des séances. */
export function computeFatigue(results: ConsultResult[]) {
  if (!results.length) return 0
  const lost = results.reduce((a, r) => a + (100 - r.finalPatience), 0) / results.length
  const length = results.reduce((a, r) => a + r.minutes, 0) / results.length
  return Math.max(5, Math.min(100, Math.round(lost * 0.7 + length * 0.5 + results.length * 6)))
}

export function fatigueLabel(f: number) {
  if (f < 25) return 'Fraîche comme une plante verte bien arrosée'
  if (f < 45) return 'A besoin d’un café. Peut-être deux.'
  if (f < 65) return 'Parle à la plante du cabinet. La plante écoute bien.'
  if (f < 85) return 'Répond « Et vous, qu’en pensez-vous ? » à la boulangère'
  return 'Envisage une reconversion dans la poterie avec Fabrice'
}

export function buildResult(st: ConsultState, kind: EndingKind, stars: number, totalClues: number, replay: boolean, reward?: Reward): ConsultResult {
  return {
    patientId: st.patientId,
    endingId: st.endingId!,
    kind,
    stars,
    minutes: st.minutes,
    tags: st.history.map((h) => h.tag),
    finalPatience: st.gauges.patience,
    clues: st.clues.length,
    totalClues,
    flags: st.flags,
    replay,
    difficulty: st.difficulty,
    reward,
  }
}

/** Enregistre une consultation terminée. Renvoie la nouvelle sauvegarde et les succès débloqués. */
export function recordConsultation(save: SaveData, r: ConsultResult): { save: SaveData; unlocked: string[]; dayCompleted: string | null } {
  const prev = save.records[r.patientId] ?? { plays: 0, bestStars: 0, endings: [], bestClues: 0 }
  const dayIdx = dayOfPatient(r.patientId)
  const dayId = dayIdx >= 0 ? CALENDAR[dayIdx].id : 'hors-agenda'
  const wasDayDone = dayIdx >= 0 && isDayDone(save, dayIdx)

  const next: SaveData = {
    ...save,
    records: {
      ...save.records,
      [r.patientId]: {
        plays: prev.plays + 1,
        bestStars: Math.max(prev.bestStars, r.stars),
        endings: Array.from(new Set([...prev.endings, r.endingId])),
        lastEnding: r.endingId,
        bestClues: Math.max(prev.bestClues, r.clues),
      },
    },
    dayResults: { ...save.dayResults, [dayId]: [...(save.dayResults[dayId] ?? []), r] },
    rewards:
      r.reward && !save.rewards.some((w) => w.name === r.reward!.name)
        ? [...save.rewards, { ...r.reward, patientId: r.patientId }]
        : save.rewards,
    totals: {
      consultations: save.totals.consultations + 1,
      silences: save.totals.silences + r.tags.filter((t) => t === 'silence').length,
      jugements: save.totals.jugements + r.tags.filter((t) => t === 'jugement').length,
      absurdes: save.totals.absurdes + r.tags.filter((t) => t === 'absurde').length,
      craquages: save.totals.craquages + (r.endingId === 'craquage' ? 1 : 0),
    },
  }

  let dayCompleted: string | null = null
  if (dayIdx >= 0 && !wasDayDone && isDayDone(next, dayIdx)) {
    const results = next.dayResults[dayId] ?? []
    dayCompleted = dayId
    next.dayReports = {
      ...next.dayReports,
      [dayId]: {
        dayId,
        patients: results.length,
        stars: results.reduce((a, x) => a + x.stars, 0),
        fatigue: computeFatigue(results),
      },
    }
  }

  const unlocked: string[] = []
  for (const a of ACHIEVEMENTS) {
    if (next.achievements[a.id]) continue
    if (a.check({ result: r, save: next, dayCompleted })) unlocked.push(a.id)
  }
  if (unlocked.length) {
    next.achievements = { ...next.achievements }
    for (const id of unlocked) next.achievements[id] = Date.now()
  }
  return { save: next, unlocked, dayCompleted }
}

/** La fin de la dernière visite de ce patient, s'il est déjà venu. */
export function previousEnding(save: SaveData, patientId: string): string | undefined {
  const r = save.records[patientId]
  if (!r || !r.plays) return undefined
  return r.lastEnding ?? r.endings[r.endings.length - 1]
}

/** Pour une séance de suivi : la fin obtenue avec ce patient la semaine précédente. */
export function firstVisitOf(save: SaveData, p: { suiteDe?: string }, getEndingOf: (id: string, ending: string) => { kind: string; stars: number } | undefined) {
  if (!p.suiteDe) return undefined
  const endingId = previousEnding(save, p.suiteDe)
  if (!endingId) return undefined
  const e = getEndingOf(p.suiteDe, endingId)
  return e ? { endingId, kind: e.kind, stars: e.stars } : undefined
}
