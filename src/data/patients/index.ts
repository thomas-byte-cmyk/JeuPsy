import type { Patient } from '../../engine/types'
import { gerard } from './gerard'
import { clemence } from './clemence'
import { couple } from './couple'
import { jeanmichel } from './jeanmichel'
import { albert } from './albert'
import { philippe } from './philippe'
import { aurelie } from './aurelie'
import { kevin } from './kevin'
import { thibault } from './thibault'
import { yann } from './yann'
import { SUIVIS } from './suivis'

/** Registre des patients. Ajouter ici chaque nouveau fichier patient. */
export const PATIENTS: Patient[] = [gerard, clemence, jeanmichel, couple, albert, philippe, aurelie, kevin, thibault, yann, ...SUIVIS]

export const PATIENT_BY_ID: Record<string, Patient> = Object.fromEntries(PATIENTS.map((p) => [p.id, p]))
