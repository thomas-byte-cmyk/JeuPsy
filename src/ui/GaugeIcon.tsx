import type { GaugeId } from '../engine/types'

/** Petites icônes dessinées pour chaque jauge. */
export function GaugeIcon({ id }: { id: GaugeId }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg className="gauge-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      {id === 'confiance' && <path {...s} d="M8 12 L11 15 L17 9 M12 3 L19 6 L19 12 Q19 18 12 21 Q5 18 5 12 L5 6 Z" />}
      {id === 'bienEtre' && (
        <g {...s}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2 V5 M12 19 V22 M2 12 H5 M19 12 H22 M5 5 L7 7 M17 17 L19 19 M5 19 L7 17 M17 7 L19 5" />
        </g>
      )}
      {id === 'comprehension' && (
        <g {...s}>
          <circle cx="11" cy="11" r="6" />
          <path d="M15.5 15.5 L21 21" />
        </g>
      )}
      {id === 'relation' && <path {...s} d="M12 20 Q4 14 4 9 Q4 5 8 5 Q11 5 12 8 Q13 5 16 5 Q20 5 20 9 Q20 14 12 20 Z" />}
      {id === 'patience' && (
        <g {...s}>
          <path d="M5 9 H16 V15 Q16 19 12 19 H9 Q5 19 5 15 Z" />
          <path d="M16 11 Q20 11 20 13.5 Q20 16 16 15.5" />
          <path d="M8 3 Q9 5 8 7 M12 3 Q13 5 12 7" />
        </g>
      )}
    </svg>
  )
}
