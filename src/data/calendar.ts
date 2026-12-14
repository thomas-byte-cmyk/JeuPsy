import type { CalendarDay, ComingSoon } from '../engine/types'

/**
 * Le calendrier des consultations.
 * Chaque journée se débloque quand toutes les consultations de la précédente sont terminées.
 */
export const CALENDAR: CalendarDay[] = [
  {
    id: 'lundi',
    week: 1,
    label: 'Lundi',
    date: '14 décembre',
    slots: [
      { time: '09:00', patientId: 'gerard' },
      { time: '14:00', patientId: 'clemence' },
    ],
  },
  {
    id: 'mardi',
    week: 1,
    label: 'Mardi',
    date: '15 décembre',
    slots: [
      { time: '11:00', patientId: 'jeanmichel' },
      { time: '18:30', patientId: 'couple' },
    ],
  },
  {
    id: 'mercredi',
    week: 1,
    label: 'Mercredi',
    date: '16 décembre',
    slots: [{ time: '17:00', patientId: 'albert' }],
  },
  {
    id: 'jeudi',
    week: 1,
    label: 'Jeudi',
    date: '17 décembre',
    slots: [
      { time: '10:00', patientId: 'philippe' },
      { time: '16:00', patientId: 'aurelie' },
    ],
  },
  {
    id: 'vendredi',
    week: 1,
    label: 'Vendredi',
    date: '18 décembre',
    slots: [
      { time: '09:00', patientId: 'thibault' },
      { time: '12:30', patientId: 'kevin' },
      { time: '18:00', patientId: 'yann' },
    ],
  },
  // ——— Semaine 2 : les séances de suivi ———
  {
    id: 'lundi2',
    week: 2,
    label: 'Lundi',
    date: '4 janvier',
    slots: [
      { time: '10:00', patientId: 'clemence2' },
      { time: '17:30', patientId: 'philippe2' },
    ],
  },
  {
    id: 'mardi2',
    week: 2,
    label: 'Mardi',
    date: '5 janvier',
    slots: [
      { time: '09:00', patientId: 'gerard2' },
      { time: '16:00', patientId: 'aurelie2' },
    ],
  },
  {
    id: 'mercredi2',
    week: 2,
    label: 'Mercredi',
    date: '6 janvier',
    slots: [
      { time: '12:30', patientId: 'kevin2' },
      { time: '17:00', patientId: 'albert2' },
    ],
  },
  {
    id: 'jeudi2',
    week: 2,
    label: 'Jeudi',
    date: '7 janvier',
    slots: [
      { time: '09:00', patientId: 'thibault2' },
      { time: '18:30', patientId: 'couple2' },
    ],
  },
  {
    id: 'vendredi2',
    week: 2,
    label: 'Vendredi',
    date: '8 janvier',
    slots: [
      { time: '11:00', patientId: 'jeanmichel2' },
      { time: '18:00', patientId: 'yann2' },
    ],
  },
]

/** Liste d'attente : patients annoncés, pas encore écrits. */
export const COMING_SOON: ComingSoon[] = []

/** Les semaines, dans l'ordre. */
export const WEEKS: number[] = Array.from(new Set(CALENDAR.map((d) => d.week)))

/** Le dernier jour d'une semaine. */
export function lastDayOfWeek(week: number) {
  const days = CALENDAR.filter((d) => d.week === week)
  return days[days.length - 1]
}
