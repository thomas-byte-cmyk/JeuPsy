import type { Look } from '../engine/types'
/**
 * Personnalisation du cadeau. Modifiez librement ces textes.
 */
export const GIFT = {
  /** prénom affiché sur l'étiquette de la psy dans les dialogues (modifiable aussi dans les Options) */
  psyName: 'Marie',
  psyFullName: 'Marie Milliere',
  psyTitle: 'Psychologue clinicienne · Sexologue',
  city: 'Pouilly-sous-Charlieu',
  dedication: 'Un jeu offert par Thomas, pour Marie ♥',
}

/** Marie dessinée dans le style des personnages du jeu (écran d'accueil). */
export const PSY_LOOK: Look = {
  skin: '#F5D0B5',
  hair: '#D9B47C',
  hairStyle: 'milong',
  outfit: '#ECE6DA',
  outfit2: '#D8CBAE',
  accessories: ['lunettes-roses', 'leopard', 'medaillon'],
  build: 'moyen',
}
