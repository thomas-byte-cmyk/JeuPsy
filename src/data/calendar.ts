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
]

/** Liste d'attente : patients annoncés, pas encore écrits. */
/** Liste d'attente : patients annoncés, pas encore écrits. */
export const COMING_SOON: ComingSoon[] = []

/** Les semaines, dans l'ordre. */
export const WEEKS: number[] = Array.from(new Set(CALENDAR.map((d) => d.week)))

/** Le dernier jour d'une semaine. */
export function lastDayOfWeek(week: number) {
  const days = CALENDAR.filter((d) => d.week === week)
  return days[days.length - 1]
}
