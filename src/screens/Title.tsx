import { Office } from '../art/Office'
import { Character } from '../art/Character'
import { GIFT, PSY_LOOK } from '../data/config'

interface Props {
  hasProgress: boolean
  onPlay: () => void
  onAchievements: () => void
  onOptions: () => void
}

/** Écran d'accueil : le cabinet vide, le titre peint sur la porte. */
export function Title({ hasProgress, onPlay, onAchievements, onOptions }: Props) {
  return (
    <div className="title-screen">
      <div className="title-bg">
        <Office decor={{ time: 'aprem', accent: '#E07A5F', seat: 'canape', props: ['pigeon'] }} clock={14 * 60 + 2} />
      </div>
      <figure className="polaroid" aria-label={`${GIFT.psyName}, dessinée`}>
        <span className="polaroid-tape" aria-hidden />
        <svg className="polaroid-pic" viewBox="10 4 180 180" role="img" aria-label={`Portrait dessiné de ${GIFT.psyName}`}>
          <rect x="0" y="0" width="200" height="200" fill="#E8D5B5" />
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={i * 17} y="0" width="1.4" height="200" fill="#CDB48E" />
          ))}
          <rect x="0" y="150" width="200" height="4" fill="#C8553D" opacity=".75" />
          <Character look={PSY_LOOK} mood="content" x={100} y={258} />
        </svg>
        <figcaption>
          Votre psy du jour
          <small>(patience infinie, ou presque)</small>
        </figcaption>
      </figure>
      <div className="title-content">
        <div className="plaque">
          <span className="plaque-name">{GIFT.psyFullName}</span>
          <span className="plaque-job">{GIFT.psyTitle}</span>
          <span className="plaque-hours">Sonnez et entrez. Ou ne sonnez pas, on peut en parler.</span>
        </div>
        <h1 className="logo">
          {'Docteur,'.split('').map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 0.05}s` }}>
              {c}
            </span>
          ))}
          <br />
          <small>
            j’ai un <em>petit</em> souci…
          </small>
        </h1>
        <p className="tagline">Une simulation de psychologue (et de sexologue) totalement sérieuse, ou presque.</p>
        <div className="title-buttons">
          <button className="btn primary big" onClick={onPlay}>
            {hasProgress ? 'Reprendre les consultations' : 'Ouvrir le cabinet'}
          </button>
          <div className="row">
            <button className="btn" onClick={onAchievements}>
              🏅 Succès
            </button>
            <button className="btn" onClick={onOptions}>
              ⚙️ Options
            </button>
          </div>
        </div>
        <p className="gift">{GIFT.dedication}</p>
      </div>
      <svg className="title-mascot" viewBox="0 0 200 270" aria-hidden>
        <Character
          look={{ skin: '#F2C7A5', hair: '#8A8580', hairStyle: 'degarni', outfit: '#6C8EBF', outfit2: '#3F5D8A', facial: 'moustache', build: 'large' }}
          mood="gene"
          x={100}
          y={268}
        />
      </svg>
    </div>
  )
}
