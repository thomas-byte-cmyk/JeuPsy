import type { Look, Mood } from '../engine/types'

interface Props {
  look: Look
  mood: Mood
  talking?: boolean
  /** miroir horizontal (pour le couple) */
  flip?: boolean
  x: number
  y: number
  scale?: number
  dim?: boolean
}

/** Assombrit une couleur hex (#rrggbb) d'un facteur 0–1. */
function shade(hex: string, f: number) {
  const n = parseInt(hex.slice(1), 16)
  const r = Math.round(((n >> 16) & 255) * f)
  const g = Math.round(((n >> 8) & 255) * f)
  const b = Math.round((n & 255) * f)
  return `rgb(${r},${g},${b})`
}

const INK = '#2B2230'

/**
 * Personnage assis, dessiné en SVG (repère interne 200 × 260).
 * Tête « chibi » expressive, respiration, clignement, bouche qui parle.
 */
export function Character({ look, mood, talking, flip, x, y, scale = 1, dim }: Props) {
  const build = look.build ?? 'moyen'
  const sw = build === 'fin' ? 44 : build === 'large' ? 62 : 52 // demi-largeur des épaules
  const skinShadow = shade(look.skin, 0.88)
  const hairDark = shade(look.hair, 0.8)
  const acc = new Set(look.accessories ?? [])
  const outfit2 = look.outfit2 ?? '#F4F1DE'

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} className={`char mood-${mood}${dim ? ' char-dim' : ''}`}>
      <g transform="translate(-100 -260)">
       <g className="char-enter">
        {/* ombre portée */}
        <ellipse cx="100" cy="258" rx={sw + 30} ry="10" fill="rgba(60,30,10,.18)" />

        <g className="char-body">
          {/* cheveux arrière */}
          <HairBack look={look} hairDark={hairDark} />

          {/* torse */}
          <path
            d={`M${100 - sw} 260 L${100 - sw} 168 Q${100 - sw} 132 ${100 - sw + 26} 128 L${100 + sw - 26} 128 Q${100 + sw} 132 ${100 + sw} 168 L${100 + sw} 260 Z`}
            fill={look.outfit}
            stroke={INK}
            strokeWidth="3"
          />
          {acc.has('leopard') && (
            <g>
              <clipPath id="torse-leo">
                <path d={`M${100 - sw} 260 L${100 - sw} 168 Q${100 - sw} 132 ${100 - sw + 26} 128 L${100 + sw - 26} 128 Q${100 + sw} 132 ${100 + sw} 168 L${100 + sw} 260 Z`} />
              </clipPath>
              <g clipPath="url(#torse-leo)">
                {Array.from({ length: 48 }, (_, i) => {
                  const col = i % 8
                  const row = Math.floor(i / 8)
                  const cx = 44 + col * 16 + (row % 2) * 8
                  const cy = 136 + row * 21
                  return (
                    <g key={i} transform={`translate(${cx} ${cy}) rotate(${(i * 53) % 180})`}>
                      <path d="M-5 -1 Q-4 -5 0 -4.5 M1 -4 Q5 -3 5 1 M4 3 Q1 5 -2 4 M-4 3 Q-6 1 -5 -1" fill="none" stroke="#4E453C" strokeWidth="2.6" strokeLinecap="round" />
                    </g>
                  )
                })}
              </g>
            </g>
          )}
          {acc.has('gilet') && (
            <>
              <path d={`M86 130 L100 190 L114 130 Z`} fill={outfit2} stroke={INK} strokeWidth="2.5" />
              <path d={`M100 190 L100 260`} stroke={INK} strokeWidth="2.5" />
              <circle cx="94" cy="210" r="3" fill={INK} />
              <circle cx="94" cy="232" r="3" fill={INK} />
            </>
          )}
          {!acc.has('gilet') && (
            <path d="M84 129 L100 152 L116 129" fill={outfit2} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          )}
          {acc.has('cravate') && <path d="M100 150 L93 160 L100 205 L107 160 Z" fill="#8C2F39" stroke={INK} strokeWidth="2" />}
          {acc.has('noeud-pap') && (
            <g>
              <path d="M100 146 L82 136 L82 158 Z M100 146 L118 136 L118 158 Z" fill="#2E86AB" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="100" cy="146" r="5" fill="#2E86AB" stroke={INK} strokeWidth="2" />
            </g>
          )}
          {acc.has('collier') && (
            <path d="M80 134 Q100 168 120 134" fill="none" stroke="#F7F3E8" strokeWidth="4" strokeDasharray="0.1 7" strokeLinecap="round" />
          )}
          {acc.has('medaillon') && (
            <g>
              <path d="M86 132 Q100 186 114 132" fill="none" stroke="#D4A62A" strokeWidth="1.8" />
              <circle cx="100" cy="176" r="7" fill="#E9C46A" stroke={INK} strokeWidth="2" />
              <circle cx="100" cy="176" r="3" fill="none" stroke="#B8860B" strokeWidth="1.2" />
            </g>
          )}
          {acc.has('echarpe') && <path d="M74 128 Q100 150 126 128 L124 144 Q100 162 76 144 Z" fill="#E07A5F" stroke={INK} strokeWidth="2.5" />}
          {acc.has('stylo') && (
            <g>
              <rect x={100 + sw - 34} y="168" width="20" height="16" rx="2" fill={shade(look.outfit, 0.85)} stroke={INK} strokeWidth="2" />
              <rect x={100 + sw - 28} y="158" width="4" height="16" rx="1" fill="#2E86AB" stroke={INK} strokeWidth="1.5" />
            </g>
          )}
          {/* bras */}
          <path
            d={`M${100 - sw + 4} 150 Q${100 - sw - 12} 200 ${100 - sw + 10} 236 Q${88} 244 ${86} 236`}
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={`M${100 + sw - 4} 150 Q${100 + sw + 12} 200 ${100 + sw - 10} 236 Q${112} 244 ${114} 236`}
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* mains */}
          <ellipse cx="92" cy="238" rx="13" ry="9" fill={look.skin} stroke={INK} strokeWidth="2.5" />
          <ellipse cx="110" cy="240" rx="13" ry="9" fill={look.skin} stroke={INK} strokeWidth="2.5" />

          {/* cou */}
          <path d="M88 112 L88 132 Q100 138 112 132 L112 112 Z" fill={skinShadow} stroke={INK} strokeWidth="2.5" />

          <g className="char-head">
            {/* oreilles */}
            <ellipse cx="55" cy="86" rx="8" ry="11" fill={look.skin} stroke={INK} strokeWidth="2.5" />
            <ellipse cx="145" cy="86" rx="8" ry="11" fill={look.skin} stroke={INK} strokeWidth="2.5" />
            {acc.has('boucles-oreilles') && (
              <>
                <circle cx="55" cy="101" r="5" fill="#E9C46A" stroke={INK} strokeWidth="1.8" />
                <circle cx="145" cy="101" r="5" fill="#E9C46A" stroke={INK} strokeWidth="1.8" />
              </>
            )}
            {/* tête */}
            <ellipse cx="100" cy="80" rx="46" ry="48" fill={look.skin} stroke={INK} strokeWidth="3" />
            {look.hairStyle === 'chauve' || look.hairStyle === 'degarni' ? (
              <ellipse cx="86" cy="46" rx="12" ry="6" fill="#fff" opacity=".35" transform="rotate(-20 86 46)" />
            ) : null}

            <Face mood={mood} talking={talking} look={look} />

            <HairFront look={look} hairDark={hairDark} />

            {acc.has('lunettes') && (
              <g fill="rgba(255,255,255,.18)" stroke={INK} strokeWidth="2.6">
                <rect x="66" y="72" width="28" height="20" rx="5" />
                <rect x="106" y="72" width="28" height="20" rx="5" />
                <path d="M94 80 L106 80" fill="none" />
              </g>
            )}
            {acc.has('lunettes-roses') && (
              <g fill="rgba(255,220,220,.22)" stroke="#D9576B" strokeWidth="3.6">
                <path d="M62 74 Q62 68 70 68 L92 68 Q96 68 96 74 L95 88 Q94 96 84 96 L72 96 Q63 96 63 88 Z" />
                <path d="M138 74 Q138 68 130 68 L108 68 Q104 68 104 74 L105 88 Q106 96 116 96 L128 96 Q137 96 137 88 Z" />
                <path d="M96 76 Q100 72 104 76" fill="none" />
                <path d="M62 74 L54 78 M138 74 L146 78" fill="none" strokeWidth="3" />
              </g>
            )}
            {acc.has('lunettes-rondes') && (
              <g fill="rgba(255,255,255,.18)" stroke={INK} strokeWidth="2.6">
                <circle cx="81" cy="82" r="14" />
                <circle cx="119" cy="82" r="14" />
                <path d="M95 80 Q100 76 105 80" fill="none" />
              </g>
            )}
            {acc.has('beret') && (
              <g>
                <path d="M56 50 Q60 18 104 18 Q146 20 146 46 Q120 38 56 50 Z" fill="#3D405B" stroke={INK} strokeWidth="2.6" />
                <path d="M102 18 L104 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
              </g>
            )}
            {acc.has('casquette') && (
              <g>
                <path d="M56 54 Q58 22 100 22 Q142 22 144 54 Z" fill="#E07A5F" stroke={INK} strokeWidth="2.6" />
                <path d="M100 54 Q140 50 168 58 Q140 64 100 60 Z" fill="#C4623F" stroke={INK} strokeWidth="2.4" />
              </g>
            )}
          </g>
        </g>
       </g>
      </g>
    </g>
  )
}

function HairBack({ look, hairDark }: { look: Look; hairDark: string }) {
  const h = look.hair
  switch (look.hairStyle) {
    case 'long':
      return <path d="M50 70 Q48 22 100 20 Q152 22 150 70 L156 160 Q100 176 44 160 Z" fill={h} stroke={INK} strokeWidth="3" />
    case 'milong':
      return (
        <path
          d="M50 70 Q46 20 100 18 Q154 20 150 70 L154 136 Q158 150 146 152 Q120 148 100 150 Q80 148 54 152 Q42 150 46 136 Z"
          fill={h}
          stroke={INK}
          strokeWidth="3"
        />
      )
    case 'carre':
      return <path d="M50 72 Q48 22 100 20 Q152 22 150 72 L152 122 Q100 132 48 122 Z" fill={h} stroke={INK} strokeWidth="3" />
    case 'boucles':
      return (
        <g fill={h} stroke={INK} strokeWidth="2.6">
          {[
            [56, 46], [80, 28], [108, 24], [134, 36], [150, 60], [152, 90], [148, 118], [48, 70], [46, 100], [54, 124], [70, 136], [132, 136],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r={i % 2 ? 22 : 20} />
          ))}
        </g>
      )
    case 'chignon':
      return <circle cx="100" cy="24" r="20" fill={h} stroke={INK} strokeWidth="3" />
    case 'queue':
      return <path d="M140 50 Q178 70 168 130 Q160 110 146 96 Z" fill={hairDark} stroke={INK} strokeWidth="3" />
    default:
      return null
  }
}

function HairFront({ look, hairDark }: { look: Look; hairDark: string }) {
  const h = look.hair
  switch (look.hairStyle) {
    case 'court':
      return <path d="M54 78 Q50 28 100 28 Q150 28 146 78 Q138 50 100 48 Q66 50 54 78 Z" fill={h} stroke={INK} strokeWidth="3" />
    case 'meche':
      return (
        <path
          d="M54 80 Q48 28 100 26 Q152 26 148 78 Q144 52 126 48 Q110 70 66 66 Q60 70 54 80 Z"
          fill={h}
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )
    case 'degarni':
      return (
        <g fill={h} stroke={INK} strokeWidth="2.6">
          <path d="M52 92 Q46 62 62 50 Q66 66 64 92 Z" />
          <path d="M148 92 Q154 62 138 50 Q134 66 136 92 Z" />
          <path d="M92 34 Q100 28 110 34" fill="none" strokeWidth="2.2" />
        </g>
      )
    case 'blanc':
      return (
        <g fill={h} stroke={INK} strokeWidth="2.6">
          <path d="M50 88 Q40 60 58 44 Q64 70 62 90 Z" />
          <path d="M150 88 Q160 60 142 44 Q136 70 138 90 Z" />
          <path d="M66 42 Q74 18 100 22 Q128 16 136 42 Q118 32 100 38 Q80 30 66 42 Z" />
        </g>
      )
    case 'chignon':
    case 'queue':
      return (
        <path d="M54 80 Q50 28 100 28 Q150 28 146 80 Q140 54 112 50 Q100 60 86 50 Q60 54 54 80 Z" fill={h} stroke={INK} strokeWidth="3" />
      )
    case 'milong':
      return (
        <g>
          <path
            d="M52 96 Q44 30 98 26 Q154 26 148 96 Q144 64 132 50 Q116 58 96 46 Q78 60 62 58 Q54 72 52 96 Z"
            fill={h}
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* racines plus foncées et raie sur le côté */}
          <path d="M70 34 Q96 24 126 32 Q112 30 96 46 Q86 36 70 34 Z" fill={hairDark} opacity=".55" />
          <path d="M96 46 Q100 34 104 28" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" opacity=".5" />
          <path d="M62 70 Q60 100 64 124 M138 70 Q142 100 136 124" fill="none" stroke={hairDark} strokeWidth="2" opacity=".6" />
        </g>
      )
    case 'long':
    case 'carre':
      return <path d="M54 82 Q50 30 100 28 Q150 30 146 82 Q140 52 120 52 Q96 64 72 54 Q58 62 54 82 Z" fill={h} stroke={INK} strokeWidth="3" />
    case 'boucles':
      return (
        <g fill={h} stroke={INK} strokeWidth="2.4">
          <circle cx="70" cy="44" r="14" />
          <circle cx="92" cy="36" r="14" />
          <circle cx="116" cy="38" r="14" />
          <circle cx="134" cy="52" r="12" />
          <circle cx="58" cy="60" r="11" />
        </g>
      )
    case 'chauve':
    default:
      return <g fill={hairDark} />
  }
}

function Face({ mood, talking, look }: { mood: Mood; talking?: boolean; look: Look }) {
  const blush = mood === 'gene' || mood === 'rire' || mood === 'content'
  const facial = look.facial ?? 'none'
  return (
    <g className="char-face">
      {/* sourcils */}
      <Brows mood={mood} color={shade(look.hair === '#EDEDED' || look.hair === '#D9D4CC' ? '#8A8580' : look.hair, 0.9)} />
      {/* yeux */}
      <g className="char-eyes">
        <Eyes mood={mood} />
      </g>
      {/* joues */}
      {blush && (
        <g fill="#F28482" opacity={mood === 'gene' ? 0.7 : 0.4}>
          <ellipse cx="72" cy="100" rx="10" ry="6" />
          <ellipse cx="128" cy="100" rx="10" ry="6" />
        </g>
      )}
      {mood === 'colere' && <ellipse cx="100" cy="80" rx="44" ry="46" fill="#E63946" opacity=".12" />}
      {/* nez */}
      <path d="M100 86 Q96 96 101 98" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      {/* barbe */}
      {facial === 'barbe' && (
        <path d="M58 96 Q60 140 100 142 Q140 140 142 96 Q132 120 100 122 Q68 120 58 96 Z" fill={look.hair} stroke={INK} strokeWidth="2.4" />
      )}
      {facial === 'bouc' && <path d="M88 118 Q100 136 112 118 Q100 124 88 118 Z" fill={look.hair} stroke={INK} strokeWidth="2.2" />}
      {/* bouche */}
      <g className={talking ? 'char-mouth talking' : 'char-mouth'}>
        <Mouth mood={mood} />
      </g>
      {facial === 'moustache' && (
        <path
          d="M80 106 Q90 98 100 104 Q110 98 120 106 Q112 112 100 108 Q88 112 80 106 Z"
          fill={look.hair === '#EDEDED' ? '#D9D9D9' : look.hair}
          stroke={INK}
          strokeWidth="2.2"
        />
      )}
      {/* effets */}
      {(mood === 'larmes') && (
        <g className="tears" fill="#8ECAE6" stroke={INK} strokeWidth="1.5">
          <path d="M74 92 Q70 102 74 106 Q78 102 74 92 Z" />
          <path d="M126 92 Q122 102 126 106 Q130 102 126 92 Z" />
        </g>
      )}
      {(mood === 'gene' || mood === 'panique') && (
        <path className="sweat" d="M146 52 Q138 64 146 70 Q154 64 146 52 Z" fill="#BDE0FE" stroke={INK} strokeWidth="2" />
      )}
      {mood === 'colere' && (
        <g className="vein" stroke="#D62828" strokeWidth="3.2" strokeLinecap="round">
          <path d="M132 40 L140 46 M140 38 L134 48 M146 44 L138 50" />
        </g>
      )}
      {mood === 'surpris' && (
        <g className="bang">
          <path d="M160 20 L156 44" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="154.5" cy="54" r="3.2" fill={INK} />
        </g>
      )}
      {mood === 'pensif' && (
        <g className="thought" fill="#fff" stroke={INK} strokeWidth="2">
          <circle cx="152" cy="40" r="4" />
          <circle cx="162" cy="28" r="6" />
          <circle cx="176" cy="12" r="9" />
        </g>
      )}
    </g>
  )
}

function Brows({ mood, color }: { mood: Mood; color: string }) {
  let l = 'M70 66 Q80 62 90 66'
  let r = 'M110 66 Q120 62 130 66'
  switch (mood) {
    case 'triste':
    case 'larmes':
    case 'gene':
      l = 'M70 68 Q80 64 90 60'
      r = 'M110 60 Q120 64 130 68'
      break
    case 'colere':
      l = 'M70 60 Q80 64 92 70'
      r = 'M108 70 Q120 64 130 60'
      break
    case 'surpris':
    case 'panique':
      l = 'M70 58 Q80 50 90 56'
      r = 'M110 56 Q120 50 130 58'
      break
    case 'pensif':
      l = 'M70 64 Q80 62 90 66'
      r = 'M110 58 Q120 52 130 58'
      break
    case 'rire':
    case 'content':
      l = 'M70 63 Q80 58 90 63'
      r = 'M110 63 Q120 58 130 63'
      break
  }
  return (
    <g fill="none" stroke={color} strokeWidth="4" strokeLinecap="round">
      <path d={l} />
      <path d={r} />
    </g>
  )
}

function Eyes({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'rire':
      return (
        <g fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round">
          <path d="M72 84 Q80 76 88 84" />
          <path d="M112 84 Q120 76 128 84" />
        </g>
      )
    case 'surpris':
      return (
        <g>
          <circle cx="80" cy="82" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="120" cy="82" r="8" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="80" cy="82" r="3.5" fill={INK} />
          <circle cx="120" cy="82" r="3.5" fill={INK} />
        </g>
      )
    case 'panique':
      return (
        <g>
          <circle cx="80" cy="82" r="9" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="120" cy="82" r="9" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <circle cx="80" cy="82" r="2.2" fill={INK} />
          <circle cx="120" cy="82" r="2.2" fill={INK} />
        </g>
      )
    case 'gene':
      return (
        <g fill={INK}>
          <ellipse cx="84" cy="84" rx="4.5" ry="5.5" />
          <ellipse cx="124" cy="84" rx="4.5" ry="5.5" />
        </g>
      )
    case 'pensif':
      return (
        <g fill={INK}>
          <ellipse cx="84" cy="79" rx="4.5" ry="5.5" />
          <ellipse cx="124" cy="79" rx="4.5" ry="5.5" />
        </g>
      )
    case 'triste':
    case 'larmes':
      return (
        <g fill={INK}>
          <ellipse cx="80" cy="85" rx="4.5" ry="5" />
          <ellipse cx="120" cy="85" rx="4.5" ry="5" />
          <circle cx="81.5" cy="83" r="1.4" fill="#fff" />
          <circle cx="121.5" cy="83" r="1.4" fill="#fff" />
        </g>
      )
    case 'colere':
      return (
        <g fill={INK}>
          <path d="M72 80 L88 84 L86 88 Q78 90 73 86 Z" />
          <path d="M128 80 L112 84 L114 88 Q122 90 127 86 Z" />
        </g>
      )
    default:
      return (
        <g fill={INK}>
          <ellipse cx="80" cy="82" rx="4.5" ry="6" />
          <ellipse cx="120" cy="82" rx="4.5" ry="6" />
          <circle cx="81.5" cy="80" r="1.5" fill="#fff" />
          <circle cx="121.5" cy="80" r="1.5" fill="#fff" />
        </g>
      )
  }
}

function Mouth({ mood }: { mood: Mood }) {
  switch (mood) {
    case 'content':
      return <path d="M86 110 Q100 122 114 110" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    case 'rire':
      return <path d="M84 106 Q100 108 116 106 Q114 126 100 127 Q86 126 84 106 Z" fill="#7A2E3A" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
    case 'triste':
    case 'larmes':
      return <path d="M88 118 Q100 108 112 118" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    case 'gene':
      return <path d="M86 114 Q91 110 96 114 Q101 118 106 114 Q111 110 115 114" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    case 'colere':
      return <path d="M88 116 L112 114" fill="none" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
    case 'surpris':
      return <ellipse cx="100" cy="115" rx="6" ry="8" fill="#7A2E3A" stroke={INK} strokeWidth="3" />
    case 'panique':
      return <path d="M84 114 Q92 106 100 114 Q108 122 116 114 L116 120 Q100 128 84 120 Z" fill="#7A2E3A" stroke={INK} strokeWidth="2.6" />
    case 'pensif':
      return <path d="M96 114 Q104 111 110 114" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    default:
      return <path d="M89 113 Q100 118 111 113" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
  }
}
