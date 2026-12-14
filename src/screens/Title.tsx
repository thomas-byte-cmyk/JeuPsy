import { Office } from '../art/Office'
import { Character } from '../art/Character'
import { GIFT } from '../data/config'
import photoPsy from '../assets/marie.jpg'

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
      <figure className="polaroid" aria-label={`Photo de ${GIFT.psyName}`}>
        <span className="polaroid-tape" aria-hidden />
        <img src={photoPsy} alt={GIFT.psyName} width={360} height={360} />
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
