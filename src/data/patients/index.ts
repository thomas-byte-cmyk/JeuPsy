import type { Patient } from '../../engine/types'
import { gerard } from './gerard'
import { clemence } from './clemence'
import { couple } from './couple'
import { jeanmichel } from './jeanmichel'
import { albert } from './albert'

/** Registre des patients. Ajouter ici chaque nouveau fichier patient. */
export const PATIENTS: Patient[] = [gerard, clemence, jeanmichel, couple, albert]

export const PATIENT_BY_ID: Record<string, Patient> = Object.fromEntries(PATIENTS.map((p) => [p.id, p]))
