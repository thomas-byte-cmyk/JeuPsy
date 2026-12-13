import type { CalendarDay, ComingSoon } from '../engine/types'

/**
 * Le calendrier des consultations.
 * Chaque journée se débloque quand toutes les consultations de la précédente sont terminées.
 */
export const CALENDAR: CalendarDay[] = [
  {
    id: 'lundi',
    label: 'Lundi',
    date: '14 décembre',
    slots: [
      { time: '09:00', patientId: 'gerard' },
      { time: '14:00', patientId: 'clemence' },
    ],
  },
  {
    id: 'mardi',
    label: 'Mardi',
    date: '15 décembre',
    slots: [
      { time: '11:00', patientId: 'jeanmichel' },
      { time: '18:30', patientId: 'couple' },
    ],
  },
  {
    id: 'mercredi',
    label: 'Mercredi',
    date: '16 décembre',
    slots: [{ time: '17:00', patientId: 'albert' }],
  },
]

/** Liste d'attente : patients annoncés, pas encore écrits. */
export const COMING_SOON: ComingSoon[] = [
  { name: 'Philippe', archetype: 'Le philosophe dépressif', motif: '« Se demande quel est le sens d’un grille-pain. Et du reste. »' },
  { name: 'Aurélie', archetype: 'La maman épuisée', motif: '« Culpabilise d’avoir passé 4 minutes seule dans sa voiture, moteur coupé. »' },
  { name: 'Kévin', archetype: 'Le séducteur maladroit', motif: '« Utilise des techniques de drague apprises dans un livre de 1974. »' },
  { name: 'Thibault', archetype: 'Le perfectionniste', motif: '« Veut des vacances productives. A un tableau de KPI pour la plage. »' },
  { name: 'Yann', archetype: 'Le jaloux professionnel', motif: '« Sa compagne a changé le code de son téléphone. Il a engagé un détective. Le détective, c’est son oncle. »' },
]
