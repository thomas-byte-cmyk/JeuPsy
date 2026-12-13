import type { Patient } from '../engine/types'
import { Character } from '../art/Character'

/** Portrait (tête et épaules) d'un patient, pour l'agenda et les fiches. */
export function Portrait({ patient, size = 64, mood = 'neutre' }: { patient: Patient; size?: number; mood?: 'neutre' | 'content' | 'rire' }) {
  const ids = Object.keys(patient.characters)
  return (
    <svg className="portrait" viewBox={ids.length === 2 ? '-10 -30 320 200' : '10 -20 180 180'} width={size * (ids.length === 2 ? 1.6 : 1)} height={size} aria-hidden>
      {ids.map((id, i) => (
        <Character key={id} look={patient.characters[id].look} mood={mood} x={ids.length === 2 ? 90 + i * 120 : 100} y={270} flip={ids.length === 2 && i === 1} />
      ))}
    </svg>
  )
}
