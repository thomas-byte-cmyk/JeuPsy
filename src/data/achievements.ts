import type { ConsultResult, SaveData } from '../engine/progression'
import { CALENDAR } from './calendar'

export interface AchievementCtx {
  result: ConsultResult
  save: SaveData
  dayCompleted: string | null
}

export interface Achievement {
  id: string
  title: string
  desc: string
  icon: string
  /** caché tant qu'il n'est pas débloqué */
  secret?: boolean
  check: (c: AchievementCtx) => boolean
}

const countTag = (r: ConsultResult, t: string) => r.tags.filter((x) => x === t).length
const allEndings = (s: SaveData) => Object.values(s.records).reduce((a, r) => a + r.endings.length, 0)

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'premiere', icon: '🛋️', title: 'Première séance', desc: 'Terminer une première consultation.', check: () => true },
  {
    id: 'ecoute45', icon: '⏱️', title: 'Je vous écoute… depuis 45 minutes',
    desc: 'Écouter vraiment Jean-Michel. Ou très, très longtemps.',
    check: ({ result }) => result.patientId === 'jeanmichel' && (result.endingId === 'horloge' || result.minutes >= 45),
  },
  {
    id: 'cestmoi', icon: '💔', title: 'Ce n’est pas vous, c’est moi',
    desc: 'Provoquer une fin gênante.',
    check: ({ result }) => result.kind === 'gene',
  },
  {
    id: 'silence', icon: '🤫', title: 'Silence thérapeutique',
    desc: 'Choisir le silence au moins deux fois dans une même séance.',
    check: ({ result }) => countTag(result, 'silence') >= 2,
  },
  {
    id: 'couple', icon: '💞', title: 'Le couple est sauvé (enfin presque)',
    desc: 'Réconcilier Nadia et Bruno avec la meilleure fin possible.',
    check: ({ result }) => result.patientId === 'couple' && result.stars === 3,
  },
  {
    id: 'vacances', icon: '🏝️', title: 'J’ai besoin de vacances moi aussi',
    desc: 'Épuiser complètement votre patience.', secret: true,
    check: ({ result }) => result.endingId === 'craquage',
  },
  {
    id: 'reprendre', icon: '🔁', title: 'On va reprendre depuis le début',
    desc: 'Rejouer une consultation déjà terminée.',
    check: ({ result }) => result.replay,
  },
  {
    id: 'poubelles', icon: '🏺', title: 'Les poubelles, c’était symbolique',
    desc: 'Comprendre ce que Gérard essayait vraiment de dire.',
    check: ({ result }) => result.patientId === 'gerard' && result.endingId === 'vase',
  },
  {
    id: 'spontane', icon: '🤸', title: 'Spontanéité non planifiée',
    desc: 'Aider Clémence à lâcher (vraiment) prise.',
    check: ({ result }) => result.patientId === 'clemence' && result.stars >= 2 && result.kind !== 'inattendu',
  },
  {
    id: 'defenestration', icon: '✈️', title: 'Défenestration thérapeutique',
    desc: 'Faire passer quelque chose par la fenêtre. Pour la bonne cause.', secret: true,
    check: ({ result }) => result.flags.includes('avion'),
  },
  {
    id: 'pigeon', icon: '🕊️', title: 'Pigeon voyageur',
    desc: 'Comprendre pourquoi Albert est vraiment venu.',
    check: ({ result }) => result.patientId === 'albert' && result.stars >= 2,
  },
  {
    id: 'inattendu', icon: '🎲', title: 'Effet secondaire inattendu',
    desc: 'Obtenir une fin que personne n’avait vue venir.',
    check: ({ result }) => result.kind === 'inattendu',
  },
  {
    id: 'trois', icon: '🌟', title: 'Main de fer, gant de velours',
    desc: 'Obtenir trois étoiles sur une consultation.',
    check: ({ result }) => result.stars === 3,
  },
  {
    id: 'detective', icon: '🔎', title: 'Sherlock du divan',
    desc: 'Découvrir tous les indices d’un patient en une seule séance.',
    check: ({ result }) => result.clues >= result.totalClues,
  },
  {
    id: 'jugement', icon: '⚖️', title: 'Ne jamais dire jamais',
    desc: 'Cumuler 5 réponses qui jugent un peu trop vite.', secret: true,
    check: ({ save }) => save.totals.jugements >= 5,
  },
  {
    id: 'lundi', icon: '☕', title: 'Lundi, ça va',
    desc: 'Terminer la journée de lundi.',
    check: ({ dayCompleted }) => dayCompleted === 'lundi',
  },
  {
    id: 'semaine', icon: '📅', title: 'Semaine bouclée',
    desc: 'Recevoir tous les patients de la première semaine.',
    check: ({ save }) => CALENDAR.filter((d) => d.week === 1).every((d) => d.slots.every((s) => (save.records[s.patientId]?.plays ?? 0) > 0)),
  },
  {
    id: 'retrouvailles', icon: '🔁', title: 'Les revoilà',
    desc: 'Terminer une première séance de suivi.',
    check: ({ result }) => CALENDAR.some((d) => d.week === 2 && d.slots.some((s) => s.patientId === result.patientId)),
  },
  {
    id: 'galette', icon: '👑', title: 'Reine du cabinet',
    desc: 'Terminer la deuxième semaine (et trouver la fève).',
    check: ({ dayCompleted }) => dayCompleted === 'vendredi2',
  },
  {
    id: 'psyfamille', icon: '🏡', title: 'Psy de famille',
    desc: 'Obtenir au moins deux étoiles à toutes les séances de suivi.', secret: true,
    check: ({ save }) => CALENDAR.filter((d) => d.week === 2).every((d) => d.slots.every((s) => (save.records[s.patientId]?.bestStars ?? 0) >= 2)),
  },
  {
    id: 'collection', icon: '🗂️', title: 'Collectionneuse de fins',
    desc: 'Découvrir 12 fins différentes.',
    check: ({ save }) => allEndings(save) >= 12,
  },
  {
    id: 'collection2', icon: '📚', title: 'Archiviste du divan',
    desc: 'Découvrir 30 fins différentes.',
    check: ({ save }) => allEndings(save) >= 30,
  },
  {
    id: 'grillepain', icon: '🍞', title: 'Le sens du grille-pain',
    desc: 'Aider Philippe à retrouver un peu de sens. Et des toasts.',
    check: ({ result }) => result.patientId === 'philippe' && result.stars === 3,
  },
  {
    id: 'charge', icon: '📜', title: 'Charge mentale partagée',
    desc: 'Aider Aurélie à ne plus porter la liste toute seule.',
    check: ({ result }) => result.patientId === 'aurelie' && result.stars === 3,
  },
  {
    id: 'chevalier', icon: '🛗', title: 'Le chevalier du 4e étage',
    desc: 'Aider Kévin à ranger son livre de 1974.',
    check: ({ result }) => result.patientId === 'kevin' && result.stars === 3,
  },
  {
    id: 'chateau', icon: '🏰', title: 'Très bien. Point.',
    desc: 'Apprendre à Thibault à ne rien mesurer.',
    check: ({ result }) => result.patientId === 'thibault' && result.stars === 3,
  },
  {
    id: 'twingo', icon: '🚗', title: 'Mission terminée, tonton',
    desc: 'Faire rentrer la Twingo jaune au garage.',
    check: ({ result }) => result.patientId === 'yann' && result.stars === 3,
  },
  {
    id: 'experte', icon: '🎓', title: 'Cheffe de service',
    desc: 'Obtenir trois étoiles en difficulté Experte.',
    check: ({ result }) => result.difficulty === 'experte' && result.stars === 3,
  },
]
