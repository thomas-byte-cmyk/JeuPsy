import { useState } from 'react'
import { ACHIEVEMENTS } from '../data/achievements'
import type { SaveData } from '../engine/progression'
import type { Difficulty } from '../engine/consultation'

export function Achievements({ save, onBack }: { save: SaveData; onBack: () => void }) {
  const count = Object.keys(save.achievements).length
  return (
    <div className="extras-screen">
      <div className="extras paper">
        <button className="btn back-inline" onClick={onBack}>
          ← Retour
        </button>
        <h1>Succès</h1>
        <p className="sub">
          {count} / {ACHIEVEMENTS.length} débloqués
        </p>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a) => {
            const got = !!save.achievements[a.id]
            return (
              <div key={a.id} className={`ach ${got ? 'got' : 'locked'}`}>
                <span className="ach-medal">{got || !a.secret ? a.icon : '❔'}</span>
                <strong>{got || !a.secret ? a.title : 'Succès secret'}</strong>
                <small>{got || !a.secret ? a.desc : 'Il faudra être… créative.'}</small>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

const DIFFS: Array<{ id: Difficulty; label: string; desc: string }> = [
  { id: 'douce', label: 'Stagiaire', desc: 'Le style de chaque réponse est indiqué. Les erreurs coûtent moins cher. La patience ne s’use pas.' },
  { id: 'normale', label: 'Titulaire', desc: 'L’expérience prévue. Les jauges sont visibles, à vous de lire entre les lignes.' },
  { id: 'experte', label: 'Cheffe de service', desc: 'Jauges masquées, erreurs plus coûteuses, patience qui fond. Pour celles qui ont 10 ans de métier.' },
]

interface OptProps {
  save: SaveData
  onChange: (patch: Partial<SaveData>) => void
  onReset: () => void
  onBack: () => void
}

export function Options({ save, onChange, onReset, onBack }: OptProps) {
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="extras-screen">
      <div className="extras paper options">
        <button className="btn back-inline" onClick={onBack}>
          ← Retour
        </button>
        <h1>Options</h1>

        <label className="field">
          <span>Votre prénom (affiché pendant les séances)</span>
          <input value={save.psyName} maxLength={24} onChange={(e) => onChange({ psyName: e.target.value || 'Marie' })} />
        </label>

        <div className="field">
          <span>Niveau de difficulté</span>
          <div className="diff-list">
            {DIFFS.map((d) => (
              <button key={d.id} className={`diff ${save.difficulty === d.id ? 'active' : ''}`} onClick={() => onChange({ difficulty: d.id })}>
                <strong>{d.label}</strong>
                <small>{d.desc}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>Vitesse du texte</span>
          <div className="seg">
            {(['lente', 'normale', 'rapide'] as const).map((s) => (
              <button key={s} className={save.textSpeed === s ? 'active' : ''} onClick={() => onChange({ textSpeed: s })}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>Bruitages</span>
          <div className="seg">
            <button className={save.sound ? 'active' : ''} onClick={() => onChange({ sound: true })}>
              activés
            </button>
            <button className={!save.sound ? 'active' : ''} onClick={() => onChange({ sound: false })}>
              coupés
            </button>
          </div>
        </div>

        <div className="field danger">
          <span>Sauvegarde</span>
          <p className="sub">La progression est enregistrée automatiquement dans ce navigateur.</p>
          {confirm ? (
            <div className="row">
              <button className="btn danger" onClick={onReset}>
                Oui, tout effacer
              </button>
              <button className="btn" onClick={() => setConfirm(false)}>
                Non !
              </button>
            </div>
          ) : (
            <button className="btn" onClick={() => setConfirm(true)}>
              Effacer la progression…
            </button>
          )}
        </div>
        <p className="credits">
          Jeu de fiction humoristique : il ne prétend pas enseigner une pratique clinique réelle. Toute ressemblance avec des patients existants serait
          une coïncidence (ou un très bon diagnostic).
        </p>
      </div>
    </div>
  )
}
