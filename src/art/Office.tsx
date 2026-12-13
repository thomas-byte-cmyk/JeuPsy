import type { ReactNode } from 'react'
import type { Decor } from '../engine/types'

/**
 * Le cabinet, dessiné en SVG (repère 1600 × 900).
 * Inspiré du vrai cabinet : mur en lattes de bois clair, horloge ronde, miroir soleil en raphia,
 * canapé en velours cognac avec plaid bleu, kilim orange, table basse ronde blanche avec aquarium,
 * grandes plantes, herbes de pampa, petit meuble blanc à rideau gris, fenêtre à cadre noir.
 *
 * Les personnages sont insérés (children) entre le dossier du canapé et l'assise,
 * pour qu'ils aient l'air vraiment assis dedans.
 */
interface Props {
  decor: Decor
  /** heure affichée par l'horloge, en minutes depuis minuit */
  clock: number
  /** objets gagnés, affichés sur l'étagère */
  shelf?: string[]
  children?: ReactNode
  className?: string
  /** cadrage (zoom) : par défaut toute la pièce */
  viewBox?: string
}

const INK = '#2B2230'

const SKY: Record<Decor['time'], [string, string]> = {
  matin: ['#BFE3F2', '#FCE9C8'],
  midi: ['#8FD0F0', '#DDF2FB'],
  aprem: ['#9CC9E8', '#F6E3B4'],
  soir: ['#3B4A7A', '#F0A868'],
}

const LIGHT: Record<Decor['time'], string> = {
  matin: 'rgba(255,245,220,.10)',
  midi: 'rgba(255,255,255,0)',
  aprem: 'rgba(255,214,150,.10)',
  soir: 'rgba(255,140,60,.16)',
}

export function Office({ decor, clock, shelf = [], children, className, viewBox = '0 0 1600 900' }: Props) {
  const [sky1, sky2] = SKY[decor.time]
  const props = new Set(decor.props ?? [])
  const h = (clock / 60) % 12
  const m = clock % 60
  const hourAngle = h * 30 + m * 0.5
  const minAngle = m * 6

  return (
    <svg className={`office ${className ?? ''}`} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9DFCF" />
          <stop offset="1" stopColor="#F3EBDD" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#DCD3C4" />
          <stop offset="1" stopColor="#EDE6DA" />
        </linearGradient>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky1} />
          <stop offset="1" stopColor={sky2} />
        </linearGradient>
        <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D08A3E" />
          <stop offset="1" stopColor="#A9622A" />
        </linearGradient>
        <linearGradient id="velvetSeat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9803A" />
          <stop offset="1" stopColor="#99551F" />
        </linearGradient>
        <linearGradient id="slats" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E3B886" />
          <stop offset="1" stopColor="#D9A76F" />
        </linearGradient>
        <pattern id="slatLines" width="9" height="10" patternUnits="userSpaceOnUse">
          <rect width="9" height="10" fill="url(#slats)" />
          <rect x="7.5" width="1.5" height="10" fill="#C48E55" opacity=".55" />
        </pattern>
        <radialGradient id="mirror" cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#FFF8E7" />
          <stop offset="1" stopColor="#D8C9A6" />
        </radialGradient>
        <radialGradient id="vignette" cx=".5" cy=".45" r=".75">
          <stop offset=".55" stopColor="rgba(0,0,0,0)" />
          <stop offset="1" stopColor="rgba(60,30,10,.28)" />
        </radialGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CDEFF2" />
          <stop offset="1" stopColor="#7FBFC7" />
        </linearGradient>
      </defs>

      {/* MUR */}
      <rect width="1600" height="640" fill="url(#wall)" />
      <rect y="630" width="1600" height="14" fill="#D6CBB8" />

      {/* Mur en lattes de bois */}
      <g>
        <rect x="70" y="40" width="470" height="600" fill="url(#slatLines)" />
        <rect x="70" y="40" width="470" height="7" fill="#D5533F" />
        <rect x="70" y="626" width="470" height="7" fill="#D5533F" />
        <rect x="533" y="40" width="7" height="593" fill="#D5533F" />
      </g>

      {/* Horloge */}
      <g transform="translate(410 200)">
        <path d="M0 -62 L0 -88" stroke="#B08B5A" strokeWidth="3" />
        <circle r="56" fill="#1F1B1E" />
        <circle r="49" fill="#FBF8F1" />
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x="-1.6" y="-45" width="3.2" height={i % 3 === 0 ? 10 : 6} fill={INK} transform={`rotate(${i * 30})`} />
        ))}
        <rect className="clock-hand" x="-3" y="-26" width="6" height="30" rx="3" fill={INK} transform={`rotate(${hourAngle})`} />
        <rect className="clock-hand" x="-2" y="-38" width="4" height="42" rx="2" fill={INK} transform={`rotate(${minAngle})`} />
        <rect className="clock-second" x="-0.8" y="-42" width="1.6" height="48" fill="#D5533F" />
        <circle r="4" fill="#D5533F" />
      </g>

      {/* Portemanteau noir */}
      <g stroke="#1F1B1E" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M150 300 L150 700" />
        <path d="M150 700 L110 760 M150 700 L190 760 M150 700 L150 770" strokeWidth="6" />
        <path d="M150 310 Q120 300 112 270 M150 310 Q180 300 188 270 M150 330 Q128 340 122 362 M150 330 Q172 340 178 362" strokeWidth="6" />
      </g>
      {/* manteau accroché */}
      <path d="M176 360 Q206 380 204 470 L170 480 Q160 420 170 362 Z" fill="#6D8A96" stroke={INK} strokeWidth="3" opacity=".95" />

      {/* Plante suspendue */}
      <g>
        <path d="M60 0 L60 70" stroke="#B08B5A" strokeWidth="2" />
        <path d="M44 68 Q60 92 76 68 Z" fill="#E8DCC8" stroke={INK} strokeWidth="2.5" />
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse key={i} cx={42 + (i % 3) * 14} cy={86 + i * 16} rx="10" ry="5" fill={i % 2 ? '#5B8C5A' : '#7FAE6A'} stroke={INK} strokeWidth="1.5" transform={`rotate(${i % 2 ? 30 : -30} ${42 + (i % 3) * 14} ${86 + i * 16})`} />
        ))}
      </g>

      {/* Miroir soleil en raphia */}
      <g transform="translate(860 200)" className="sun-mirror">
        {Array.from({ length: 48 }).map((_, i) => (
          <path key={i} d="M0 -58 L0 -96" stroke={i % 2 ? '#D9BE8C' : '#E6D0A4'} strokeWidth="7" strokeLinecap="round" transform={`rotate(${i * 7.5})`} />
        ))}
        <circle r="60" fill="#E6D0A4" stroke="#C9A96E" strokeWidth="3" />
        <circle r="44" fill="url(#mirror)" stroke="#BFA06A" strokeWidth="3" />
        <path d="M-22 -18 L-8 -32 M-14 -4 L6 -24" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" />
      </g>

      {/* Cadres */}
      <g>
        <rect x="1012" y="120" width="88" height="110" fill="#1F1B1E" />
        <rect x="1020" y="128" width="72" height="94" fill="#F7F1E3" />
        <circle cx="1056" cy="176" r="24" fill="#F2C14E" />
        <path d="M1040 196 Q1056 150 1074 190" fill="none" stroke="#8C5A3C" strokeWidth="3" />
      </g>
      {/* Calendrier mural (couple) */}
      {props.has('calendrier') && (
        <g transform="translate(948 262) rotate(3)">
          <rect width="58" height="70" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <rect width="58" height="16" fill="#D5533F" />
          <text x="29" y="50" textAnchor="middle" fontSize="26" fontFamily="Fredoka, sans-serif" fill={INK}>15</text>
        </g>
      )}

      {/* FENÊTRE */}
      <g>
        <rect x="1196" y="96" width="252" height="470" fill="#1F1B1E" />
        <rect x="1210" y="110" width="224" height="442" fill="url(#sky)" />
        {decor.time === 'soir' ? (
          <circle cx="1380" cy="180" r="22" fill="#FFF3D6" opacity=".85" />
        ) : (
          <g fill="#fff" opacity=".85" className="clouds">
            <ellipse cx="1270" cy="190" rx="40" ry="14" />
            <ellipse cx="1300" cy="180" rx="30" ry="14" />
            <ellipse cx="1380" cy="270" rx="34" ry="12" />
          </g>
        )}
        {/* arbre dehors */}
        <g opacity=".55">
          <rect x="1388" y="380" width="10" height="172" fill="#6B5A4A" />
          <circle cx="1394" cy="380" r="46" fill="#8DB580" />
          <circle cx="1360" cy="410" r="30" fill="#7FA872" />
        </g>
        {props.has('pluie') && (
          <g className="rain" stroke="#E8F1FA" strokeWidth="2" opacity=".75">
            {Array.from({ length: 22 }).map((_, i) => (
              <path key={i} d={`M${1218 + ((i * 37) % 210)} ${120 + ((i * 53) % 380)} l-6 18`} />
            ))}
          </g>
        )}
        <rect x="1318" y="110" width="8" height="442" fill="#1F1B1E" />
        <rect x="1196" y="556" width="252" height="14" fill="#2A2528" />
        {/* store enrouleur */}
        <rect x="1196" y="84" width="252" height="24" rx="4" fill="#2A2528" />
        {props.has('pigeon') && <Pigeon x={1262} y={556} />}
      </g>

      {/* Petit meuble blanc à rideau gris */}
      <g>
        <rect x="1028" y="420" width="140" height="214" rx="6" fill="#F7F5F0" stroke={INK} strokeWidth="3" />
        <rect x="1042" y="436" width="112" height="182" fill="#B9B6B0" />
        {Array.from({ length: 22 }).map((_, i) => (
          <rect key={i} x={1044 + i * 5} y="436" width="1.5" height="182" fill="#9E9A93" />
        ))}
        {/* lampe en fil noir */}
        <g>
          <path d="M1074 420 Q1070 380 1098 362 Q1126 380 1122 420 Z" fill="none" stroke="#1F1B1E" strokeWidth="3" />
          <path d="M1078 400 L1118 400 M1082 384 L1114 384 M1086 372 L1110 372 M1098 362 L1098 420 M1086 366 L1080 418 M1110 366 L1116 418" stroke="#1F1B1E" strokeWidth="1.6" />
          <ellipse cx="1098" cy="402" rx="12" ry="10" fill="#FFD98A" opacity=".5" className="lamp-glow" />
        </g>
        {/* pampa */}
        <g>
          <path d="M1150 420 Q1144 380 1150 360 Q1164 380 1160 420 Z" fill="#A15C3E" stroke={INK} strokeWidth="2.5" />
          {[[-30, 300], [-10, 280], [12, 296], [28, 318], [-4, 262]].map(([dx, ty], i) => (
            <g key={i} className="pampa" style={{ animationDelay: `${i * 0.4}s` }}>
              <path d={`M1155 362 Q${1155 + dx * 0.5} ${ty + 30} ${1155 + dx} ${ty}`} stroke="#B89B72" strokeWidth="2" fill="none" />
              <ellipse cx={1155 + dx} cy={ty} rx="7" ry="20" fill="#EBDDBF" transform={`rotate(${dx} ${1155 + dx} ${ty})`} />
            </g>
          ))}
        </g>
      </g>

      {/* Étagère des souvenirs (objets gagnés) */}
      {shelf.length > 0 && (
        <g>
          <rect x="196" y="392" width="240" height="11" rx="3" fill="#8C5A3C" stroke={INK} strokeWidth="2.5" />
          <path d="M214 403 L222 420 M418 403 L410 420" stroke={INK} strokeWidth="3" />
          {shelf.slice(-7).map((icon, i) => (
            <text key={i} x={216 + i * 33} y="388" fontSize="28" textAnchor="middle" className="shelf-item" style={{ animationDelay: `${i * 0.15}s` }}>
              {icon}
            </text>
          ))}
        </g>
      )}

      {/* SOL */}
      <rect y="640" width="1600" height="260" fill="url(#floor)" />

      {/* Grande plante (caoutchouc) */}
      <g className="big-plant">
        <path d="M590 640 L600 560 L652 560 L662 640 Z" fill="#EFE6D6" stroke={INK} strokeWidth="3" />
        <path d="M626 560 Q620 420 640 240" stroke="#5E4B3A" strokeWidth="5" fill="none" />
        <path d="M626 520 Q600 430 560 360" stroke="#5E4B3A" strokeWidth="4" fill="none" />
        {[
          [640, 240, -20], [618, 270, 40], [664, 288, -50], [600, 320, 30], [672, 340, -30], [560, 360, 20], [590, 400, -40],
          [660, 400, 40], [580, 450, 10], [646, 460, -60], [538, 330, -10], [700, 300, 60], [620, 210, 10],
        ].map(([cx, cy, r], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="30" ry="15" fill={i % 3 === 0 ? '#4F7F4A' : i % 3 === 1 ? '#6E9B5E' : '#87B06E'} stroke={INK} strokeWidth="2" transform={`rotate(${r} ${cx} ${cy})`} />
        ))}
      </g>

      {/* Tapis kilim */}
      <g>
        <path d="M430 700 L1250 700 L1420 900 L250 900 Z" fill="#D8743A" stroke="#9E4E22" strokeWidth="3" />
        <path d="M470 718 L1214 718 L1374 884 L300 884 Z" fill="none" stroke="#6B3A1E" strokeWidth="5" />
        <path d="M410 760 L1290 760" stroke="#F2C14E" strokeWidth="10" />
        <path d="M370 812 L1330 812" stroke="#3D5A73" strokeWidth="9" />
        <path
          d="M360 840 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20 l30 -20 l30 20"
          fill="none"
          stroke="#F4E3C3"
          strokeWidth="4"
        />
        <path d="M440 738 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12 l20 -12 l20 12" fill="none" stroke="#8C2F39" strokeWidth="3" />
      </g>

      {/* CANAPÉ : dossier */}
      <g>
        <path d="M478 470 Q478 436 512 434 L1088 434 Q1122 436 1122 470 L1122 600 L478 600 Z" fill="url(#velvet)" stroke={INK} strokeWidth="4" />
        {/* plaid bleu */}
        <path d="M560 436 Q700 418 860 438 L880 520 Q820 500 760 512 Q680 498 590 510 Z" fill="#3E6E9E" stroke={INK} strokeWidth="3" />
        <path d="M600 448 Q720 434 840 452" stroke="#5A8CBD" strokeWidth="5" fill="none" opacity=".7" />
        {/* coussins */}
        <g>
          <rect x="520" y="480" width="96" height="88" rx="18" fill="#C77B35" stroke={INK} strokeWidth="3" transform="rotate(-8 568 524)" />
          <rect x="986" y="480" width="96" height="88" rx="18" fill="#C77B35" stroke={INK} strokeWidth="3" transform="rotate(8 1034 524)" />
          <g transform="rotate(-6 650 520)">
            <rect x="606" y="482" width="88" height="80" rx="14" fill="#F4EEE2" stroke={INK} strokeWidth="3" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${620 + i * 24} ${500} q8 18 0 36`} stroke="#2B2230" strokeWidth="3" fill="none" />
            ))}
          </g>
          <g transform="rotate(6 950 520)">
            <rect x="904" y="482" width="90" height="80" rx="14" fill={decor.accent} stroke={INK} strokeWidth="3" />
            <circle cx="949" cy="522" r="22" fill="#F4EEE2" opacity=".75" />
            <path d="M920 540 Q949 500 978 540" stroke="#2B2230" strokeWidth="3" fill="none" opacity=".6" />
          </g>
        </g>
      </g>

      {/* PERSONNAGES */}
      <g className="patients">{children}</g>

      {/* CANAPÉ : assise et accoudoirs */}
      <g>
        <path d="M486 600 Q480 574 520 572 L1080 572 Q1120 574 1114 600 L1114 660 L486 660 Z" fill="url(#velvetSeat)" stroke={INK} strokeWidth="4" />
        <path d="M800 574 L800 660" stroke="#7E4518" strokeWidth="3" opacity=".6" />
        <path d="M440 520 Q440 490 470 490 L500 490 Q528 492 528 524 L528 676 L440 676 Z" fill="url(#velvet)" stroke={INK} strokeWidth="4" />
        <path d="M1160 520 Q1160 490 1130 490 L1100 490 Q1072 492 1072 524 L1072 676 L1160 676 Z" fill="url(#velvet)" stroke={INK} strokeWidth="4" />
        <path d="M460 676 L452 716 M1140 676 L1148 716 M790 660 L786 704 M810 660 L814 704" stroke="#1F1B1E" strokeWidth="6" strokeLinecap="round" />
      </g>

      {/* Sac de courses plié (Gérard) */}
      {props.has('sac-poubelle') && (
        <g transform="translate(400 700) rotate(-10)">
          <path d="M0 0 L60 0 L56 50 L4 50 Z" fill="#F7F3E8" stroke={INK} strokeWidth="3" />
          <path d="M14 0 Q30 -26 46 0" fill="none" stroke={INK} strokeWidth="3" />
          <text x="30" y="34" textAnchor="middle" fontSize="14" fontFamily="Fredoka, sans-serif" fill="#3E6E9E">♻</text>
        </g>
      )}

      {/* Table basse ronde blanche à deux plateaux */}
      <g>
        <ellipse cx="1300" cy="862" rx="150" ry="34" fill="#F7F5F0" stroke={INK} strokeWidth="3" />
        <path d="M1188 790 L1188 860 M1412 790 L1412 860 M1300 812 L1300 890" stroke="#B9B6B0" strokeWidth="6" />
        <ellipse cx="1300" cy="786" rx="150" ry="36" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
        <path d="M1150 786 L1150 798 Q1300 840 1450 798 L1450 786" fill="#ECE8E0" stroke={INK} strokeWidth="3" />
        {/* aquarium */}
        <g className="aquarium">
          <rect x="1302" y="718" width="104" height="66" rx="5" fill="url(#water)" stroke={INK} strokeWidth="3" />
          <rect x="1298" y="710" width="112" height="12" rx="3" fill="#F7F5F0" stroke={INK} strokeWidth="2.5" />
          <path d="M1312 782 Q1330 760 1340 782 M1370 782 Q1380 754 1392 782" stroke="#3E7A4C" strokeWidth="4" fill="none" />
          <g className="fish">
            <path d="M0 0 q10 -8 20 0 q-10 8 -20 0 l-8 -6 l0 12 Z" fill="#F28C38" stroke={INK} strokeWidth="1.5" />
          </g>
          <circle className="bubble" cx="1350" cy="760" r="3" fill="#fff" opacity=".8" />
        </g>
        {/* boîte de mouchoirs */}
        <g>
          <rect x="1200" y="740" width="70" height="42" rx="4" fill="#F4EEE2" stroke={INK} strokeWidth="3" />
          <path d="M1222 742 Q1234 712 1250 742" fill="#fff" stroke={INK} strokeWidth="2.5" />
          <path d="M1206 766 l58 0" stroke={decor.accent} strokeWidth="5" />
        </g>
        {/* bougie */}
        <g>
          <rect x="1160" y="752" width="30" height="34" rx="6" fill="rgba(255,255,255,.7)" stroke={INK} strokeWidth="2.5" />
          <path className="flame" d="M1175 744 Q1168 734 1175 724 Q1182 734 1175 744 Z" fill="#FFB347" />
        </g>
        {/* agenda (Clémence) */}
        {props.has('agenda') && (
          <g transform="translate(1196 792) rotate(-6)">
            <rect width="80" height="20" rx="3" fill="#8C2F39" stroke={INK} strokeWidth="2.5" />
            <rect x="4" y="4" width="72" height="4" fill="#F4EEE2" />
          </g>
        )}
        {props.has('chronometre') && (
          <g transform="translate(1424 760)">
            <circle r="16" fill="#F4EEE2" stroke={INK} strokeWidth="2.5" />
            <rect x="-3" y="-24" width="6" height="8" fill={INK} />
            <path className="clock-second" d="M0 0 L0 -11" stroke="#D5533F" strokeWidth="2.5" />
          </g>
        )}
      </g>

      {/* Fauteuil bleu nuit de la psy (premier plan, coin) */}
      <g>
        <path d="M1500 900 L1500 690 Q1500 650 1540 650 L1600 650 L1600 900 Z" fill="#2C3A4F" stroke={INK} strokeWidth="4" />
        <path d="M1520 720 Q1560 700 1600 710" stroke="#3E5068" strokeWidth="6" fill="none" />
        <rect x="1530" y="672" width="80" height="60" rx="14" fill="#E3D3B5" stroke={INK} strokeWidth="3" transform="rotate(-10 1570 700)" />
      </g>

      {/* Lumière */}
      <rect width="1600" height="900" fill={LIGHT[decor.time]} pointerEvents="none" />
      <rect width="1600" height="900" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  )
}

function Pigeon({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} className="pigeon">
      <g className="pigeon-body">
        <ellipse cx="0" cy="-22" rx="30" ry="20" fill="#9AA3AD" stroke={INK} strokeWidth="2.5" />
        <path d="M-6 -26 Q10 -36 24 -22 Q8 -18 -6 -26 Z" fill="#7D8792" stroke={INK} strokeWidth="2" />
        <path d="M2 -30 Q8 -32 12 -28" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <path d="M-30 -24 L-46 -18 L-30 -14 Z" fill="#7D8792" stroke={INK} strokeWidth="2" />
        <g className="pigeon-head">
          <path d="M18 -38 Q20 -50 30 -50 Q40 -48 38 -38 Q34 -30 22 -30 Z" fill="#8A93A0" stroke={INK} strokeWidth="2.5" />
          <path d="M20 -36 Q28 -32 36 -36" stroke="#6CA88F" strokeWidth="4" fill="none" />
          <circle cx="32" cy="-44" r="2.6" fill="#E76F51" />
          <circle cx="32" cy="-44" r="1.2" fill={INK} />
          <path d="M38 -42 L46 -40 L38 -38 Z" fill="#F4A261" stroke={INK} strokeWidth="1.5" />
        </g>
        <path d="M-4 -3 L-4 4 M6 -3 L6 4" stroke="#E76F51" strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  )
}
