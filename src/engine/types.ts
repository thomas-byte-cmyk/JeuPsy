/**
 * Types du moteur narratif.
 *
 * Le moteur ne connaît AUCUN patient : il lit des données qui respectent ces types.
 * Pour ajouter un patient, il suffit de créer un fichier dans src/data/patients/
 * et de l'ajouter au registre (src/data/patients/index.ts) et au calendrier.
 */

/** Les cinq jauges de la consultation (0 à 100). */
export type GaugeId = 'confiance' | 'bienEtre' | 'comprehension' | 'relation' | 'patience'
export type Gauges = Record<GaugeId, number>

/** Expressions possibles d'un personnage. */
export type Mood =
  | 'neutre'
  | 'content'
  | 'rire'
  | 'triste'
  | 'larmes'
  | 'gene'
  | 'colere'
  | 'surpris'
  | 'pensif'
  | 'panique'

/** Le « style » d'une réponse de la psy (sert aux statistiques et aux succès). */
export type Tag =
  | 'ecoute'
  | 'empathie'
  | 'curiosite'
  | 'conseil'
  | 'jugement'
  | 'absurde'
  | 'silence'
  | 'direct'

/** Les étapes d'une consultation. */
export type Phase = 'accueil' | 'discussion' | 'exploration' | 'conclusion'

/** Conditions sur l'état de la consultation. */
export type Condition =
  | { flag: string }
  | { not: string }
  | { gauge: GaugeId; min?: number; max?: number }
  | { counter: string; min?: number; max?: number }
  /** différence counter[a] - counter[b] */
  | { diff: [string, string]; min?: number; max?: number }
  | { all: Condition[] }
  | { any: Condition[] }

/** Conséquences d'un choix ou de l'entrée dans un nœud. */
export interface Effects {
  confiance?: number
  bienEtre?: number
  comprehension?: number
  relation?: number
  patience?: number
  /** drapeaux à activer */
  set?: string[]
  /** compteurs à incrémenter (ex. { nadia: 1 }) */
  count?: Record<string, number>
  /** indices du carnet découverts (ids de patient.clues) */
  clues?: string[]
}

/**
 * Une réplique.
 * s = qui parle : un id de personnage du patient, 'psy' (la joueuse) ou 'narr' (narration).
 * m = expression du personnage pendant la réplique.
 */
export interface Line {
  s: string
  t: string
  m?: Mood
  /** la réplique n'est affichée que si la condition est vraie */
  if?: Condition
}

export interface Choice {
  /** texte affiché sur la fiche-réponse */
  t: string
  tag: Tag
  fx?: Effects
  next: string
  /** le choix n'apparaît que si la condition est vraie */
  if?: Condition
}

export interface Branch {
  if: Condition
  next: string
}

/** Petit effet de mise en scène déclenché à l'entrée d'un nœud. */
export type SceneEffect = 'shake' | 'flash' | 'dim' | 'hearts' | 'rain' | 'confetti' | 'paper-plane' | 'pigeon'

export interface DialogueNode {
  phase: Phase
  /** répliques jouées dans l'ordre */
  lines: Line[]
  /** effets appliqués à l'entrée du nœud */
  fx?: Effects
  /** minutes qui s'écoulent pendant ce nœud (3 par défaut) */
  minutes?: number
  scene?: SceneEffect
  /**
   * Après les répliques, UNE des sorties suivantes :
   * - choices : la joueuse choisit
   * - branch (+ else) : aiguillage automatique selon l'état
   * - next : enchaînement automatique
   * - ending : fin de la consultation (id dans patient.endings)
   */
  choices?: Choice[]
  branch?: Branch[]
  else?: string
  next?: string
  ending?: string
}

export type EndingKind = 'reussite' | 'progres' | 'rate' | 'gene' | 'inattendu'

export interface Reward {
  icon: string
  name: string
  desc: string
}

export interface Ending {
  title: string
  kind: EndingKind
  stars: 0 | 1 | 2 | 3
  /** paragraphes de l'épilogue */
  text: string[]
  /** diagnostic humoristique affiché sur le compte-rendu */
  diagnosis: string
  /** ligne « Règlement » du compte-rendu */
  invoice: string
  /** objet ajouté à l'étagère des souvenirs */
  reward?: Reward
}

/** Apparence d'un personnage dessiné en SVG. */
export interface Look {
  skin: string
  hair: string
  hairStyle: 'court' | 'chauve' | 'degarni' | 'chignon' | 'long' | 'queue' | 'boucles' | 'carre' | 'meche' | 'blanc' | 'milong'
  outfit: string
  outfit2?: string
  facial?: 'moustache' | 'barbe' | 'bouc' | 'none'
  accessories?: Array<
    'lunettes' | 'lunettes-rondes' | 'cravate' | 'noeud-pap' | 'boucles-oreilles' | 'echarpe' | 'collier' | 'casquette' | 'beret' | 'stylo' | 'gilet' | 'lunettes-roses' | 'medaillon' | 'leopard'
  >
  /** carrure : 'fin', 'moyen', 'large' */
  build?: 'fin' | 'moyen' | 'large'
}

export interface CharacterDef {
  name: string
  look: Look
  /** couleur de l'étiquette de nom */
  color: string
}

export interface Decor {
  /** lumière de la fenêtre */
  time: 'matin' | 'midi' | 'aprem' | 'soir'
  /** couleur du coussin / des accents */
  accent: string
  /** accessoires spécifiques dans le décor */
  props?: Array<'pigeon' | 'agenda' | 'sac-poubelle' | 'calendrier' | 'chronometre' | 'pluie'>
  /** 'fauteuil' (1 patient) ou 'canape' (couple) */
  seat: 'fauteuil' | 'canape'
}

export interface Patient {
  id: string
  /** nom affiché sur l'agenda */
  name: string
  age: string
  job: string
  /** ex. « Le mari incompris » */
  archetype: string
  /** motif de consultation (ce que la secrétaire a noté) */
  motif: string
  /** 1 à 3 */
  difficulty: 1 | 2 | 3
  /** fiche patient affichée avant la séance */
  file: string[]
  characters: Record<string, CharacterDef>
  decor: Decor
  startGauges?: Partial<Gauges>
  start: string
  /**
   * Répliques d'accueil quand le patient revient (consultation rejouée), selon la fin précédente.
   * Clé '*' : par défaut. Le flag « revient » est posé, et « avant_<fin> ».
   */
  retour?: Record<string, Line[]>
  /**
   * Séance de suivi : id du patient de la semaine précédente. La fin obtenue alors pose les flags
   * « s1_<fin> », « s1_<type de fin> » et « s1_bien » (2 étoiles ou plus) ou « s1_dur ».
   */
  suiteDe?: string
  nodes: Record<string, DialogueNode>
  endings: Record<string, Ending>
  /** indices à découvrir, affichés dans le carnet */
  clues: Record<string, string>
}

export interface CalendarSlot {
  time: string
  patientId: string
}

export interface CalendarDay {
  id: string
  /** numéro de la semaine (1, 2…) */
  week: number
  label: string
  date: string
  slots: CalendarSlot[]
}

export interface ComingSoon {
  name: string
  archetype: string
  motif: string
}
