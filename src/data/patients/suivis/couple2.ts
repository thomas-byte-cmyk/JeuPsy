import type { Patient } from '../../../engine/types'
import { couple } from '../couple'

/**
 * NADIA & BRUNO — Séance de suivi (semaine 2)
 * Depuis Noël, Ginette, la mère de Bruno, vit chez eux (dégât des eaux chez elle). Canapé-lit dans le
 * bureau, cloison en placo, ouïe de chouette. Elle frappe à 22 h pour proposer une tisane.
 * Nadia bout en silence ; Bruno ne sait pas dire non à sa mère. Il faut que chacun dise sa part,
 * et que ce soit Bruno, pas Nadia, qui pose la limite à sa mère.
 */
export const couple2: Patient = {
  id: 'couple2',
  suiteDe: 'couple',
  name: 'Nadia & Bruno Ferrandon',
  age: '41 et 43 ans',
  job: 'Infirmière de nuit / Professeur de SVT',
  archetype: 'Séance de suivi',
  motif: '« Rendez-vous demandé par SMS, à 3 h du matin, par Nadia : “Il y a quelqu’un de plus dans le couple.” Suivi, à 3 h 02 : “Pas comme ça.” »',
  difficulty: 2,
  file: ['Deuxième rendez-vous. Ils se sont assis sur le canapé, à égale distance des deux bords. Entre eux, un coussin. Il a l’air de jouer un rôle.'],
  characters: couple.characters,
  decor: { time: 'soir', accent: '#B8584A', seat: 'canape', props: ['calendrier'] },
  startGauges: { confiance: 40, bienEtre: 30, relation: 35 },
  clues: {
    ginette: 'Depuis Noël, Ginette, la mère de Bruno, vit chez eux. Dégât des eaux chez elle. « Trois semaines, maximum. » Ça fait quatre.',
    cloison: 'Elle dort dans le bureau, de l’autre côté d’une cloison en placo. Elle entend tout. Elle frappe à 22 h pour proposer de la tisane.',
    nadia: 'Nadia n’ose rien dire : « C’est ta mère. »',
    bruno: 'Bruno n’a jamais dit non à sa mère. Il ne sait pas comment on fait.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Nadia et Bruno sont de retour. Ils arrivent séparément, à deux minutes d’écart. Bruno explique qu’il a « déposé sa mère chez le coiffeur ». Nadia lève les yeux au ciel, très discrètement, mais pas assez.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_moratoire' }, t: 'Nadia et Bruno entrent. Ils ont le dossier — vide — sous le bras. Ils disent que tout allait très bien. Le verbe est à l’imparfait.' },
        { s: 'narr', if: { flag: 's1_affiche' }, t: 'Nadia et Bruno entrent. Bruno dit que l’affiche « ZONE CÂLINS » a dû être retirée du frigo. Pour des raisons, dit-il, « familiales ».' },
        { s: 'narr', if: { flag: 's1_en_ligne' }, t: 'Nadia et Bruno entrent. Nadia dit : « On ne reste plus en ligne. La ligne est occupée. » Bruno ne rit pas. C’est mauvais signe, il rit toujours.' },
        { s: 'narr', if: { flag: 's1_grille_pain' }, t: 'Nadia et Bruno entrent. Bruno dit qu’ils ne font plus de toasts. Parce que quelqu’un d’autre en fait. Tous les matins. À 6 h.' },
        { s: 'narr', if: { flag: 's1_etretat' }, t: 'Nadia et Bruno entrent. Ils sont à jour administrativement. Ils l’annoncent comme on annonce un deuil.' },
        { s: 'narr', if: { flag: 's1_tribunal' }, t: 'Nadia et Bruno entrent. Ils avaient laissé un avis sévère. Nadia dit : « On l’a retiré. On avait besoin de revenir. » Bruno ajoute : « Et vous êtes la seule à ne pas connaître ma mère. »' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Nadia et Bruno entrent et s’assoient chacun à un bout du canapé. Le coussin du milieu a l’air de très bien connaître la situation.' },
        { s: 'nadia', m: 'colere', t: 'Sa mère vit chez nous. Depuis Noël. Dégât des eaux. « Trois semaines maximum. » Ça fait quatre semaines. Elle a ramené sa machine à pain.' },
        { s: 'bruno', m: 'gene', t: 'C’est ma mère, quand même. Elle n’allait pas dormir dans l’eau.' },
      ],
      fx: { clues: ['ginette'] },
      choices: [
        { t: 'Comment ça se passe, concrètement, à la maison ?', tag: 'curiosite', fx: { comprehension: 10, set: ['concret'] }, next: 'cloison' },
        { t: 'Nadia, qu’est-ce qui est le plus dur pour vous ?', tag: 'ecoute', fx: { relation: 10, confiance: 5 }, next: 'nadia_parle' },
        { t: 'Bruno, il faut que vous mettiez votre mère dehors.', tag: 'jugement', fx: { confiance: -15, relation: -10, set: ['brusque'] }, next: 'bruno_bloque' },
      ],
    },
    cloison: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'gene', t: 'Elle dort dans le bureau. La cloison est en placo. Elle entend… tout. Elle a une ouïe de chouette. Elle entend la bouilloire du voisin.' },
        { s: 'nadia', m: 'colere', t: 'Mardi, à 22 h, il a posé la main sur mon épaule. Une main. Sur une épaule. Trente secondes plus tard : toc toc. « Vous voulez une petite tisane, les enfants ? »' },
        { s: 'bruno', m: 'rire', t: 'Verveine. Elle a dit verveine. C’était presque drôle.' },
        { s: 'nadia', m: 'colere', t: 'Ce n’était pas drôle, Bruno.' },
      ],
      fx: { clues: ['cloison'] },
      next: 'nadia_parle',
    },
    nadia_parle: {
      phase: 'exploration',
      lines: [
        { s: 'nadia', m: 'triste', t: 'Le plus dur ? C’est que je ne peux rien dire. « C’est ta mère. » Si je dis quelque chose, c’est moi la méchante. Alors je fais des gardes en plus. Au moins, à l’hôpital, personne ne m’apporte de verveine.' },
        { s: 'nadia', m: 'larmes', t: 'On venait juste de se retrouver, un peu. Et là, j’ai l’impression d’être revenue à zéro. Avec une belle-mère en plus.' },
      ],
      fx: { clues: ['nadia'] },
      choices: [
        { t: 'Bruno, vous entendez ce que Nadia vient de dire ?', tag: 'ecoute', fx: { relation: 10, comprehension: 10, set: ['entend'] }, next: 'bruno_parle' },
        { t: 'Vous avez peur de perdre ce que vous veniez de retrouver.', tag: 'empathie', fx: { bienEtre: 10, relation: 10, set: ['peur_perdre'] }, next: 'bruno_parle' },
        { t: 'Vous pourriez aussi prendre un peu sur vous, Nadia. C’est temporaire.', tag: 'jugement', fx: { confiance: -15, bienEtre: -10 }, next: 'bruno_parle' },
      ],
    },
    bruno_bloque: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'colere', t: 'Dehors ? En janvier ? Elle a 74 ans ! Et un genou en titane !' },
        { s: 'nadia', m: 'gene', t: 'Ce n’est pas ce que je veux non plus… Je ne veux pas qu’elle dorme dehors. Je veux juste qu’elle ne frappe pas à 22 h.' },
      ],
      next: 'bruno_parle',
    },
    bruno_parle: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'Je n’ai jamais dit non à ma mère. Jamais. Même à 15 ans, quand elle m’a tricoté un pull avec un renne dessus. Je l’ai porté. Au lycée. Toute une année.' },
        { s: 'bruno', m: 'triste', t: 'Mon père, lui, disait non pour deux. Depuis qu’il est mort, j’ai l’impression que si je lui dis non, elle va se retrouver toute seule. Et que ce sera ma faute.' },
      ],
      fx: { clues: ['bruno'] },
      choices: [
        { t: 'Dire non à votre mère, ce n’est pas l’abandonner. C’est lui dire où est votre porte.', tag: 'empathie', fx: { confiance: 15, comprehension: 10, set: ['porte'] }, next: 'conclusion' },
        { t: 'Et si c’était Nadia qui lui parlait ? Entre femmes, c’est plus simple.', tag: 'conseil', fx: { relation: -10, set: ['nadia_seule'] }, next: 'conclusion' },
        { t: 'Le pull au renne… il existe encore ?', tag: 'absurde', fx: { bienEtre: 10, set: ['renne'] }, next: 'renne' },
      ],
    },
    renne: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'rire', t: 'Il est dans le placard. Elle me demande chaque Noël pourquoi je ne le mets plus.' },
        { s: 'nadia', m: 'rire', t: 'Il l’a mis une fois, pour moi, la première année. J’ai su ce jour-là que je l’épouserais. Un homme capable de porter ça pour faire plaisir…' },
        { s: 'nadia', m: 'pensif', t: '…c’est aussi un homme incapable de dire non. Je l’ai épousé pour ça. Et c’est pour ça qu’on en est là.' },
      ],
      fx: { relation: 10, comprehension: 10, set: ['porte'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'On fait quoi, alors ? Je ne vais pas changer ma mère en une séance.' },
        { s: 'nadia', m: 'neutre', t: 'Et moi je ne vais pas faire des gardes jusqu’en mars.' },
      ],
      choices: [
        { t: 'Bruno, c’est à vous de parler à votre mère. Avec douceur, mais avec une date. Et une porte fermée le soir.', tag: 'direct', next: 'fin_porte_b' },
        { t: 'Offrez-vous une nuit d’hôtel à Roanne. Sans le dire à personne.', tag: 'conseil', next: 'fin_hotel' },
        { t: 'Patientez. Elle partira bien un jour.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_verveine' },
      ],
    },
    fin_porte_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'porte' }, { not: 'nadia_seule' }, { gauge: 'confiance', min: 40 }] }, next: 'fin_porte' }],
      else: 'fin_hotel',
    },
    fin_porte: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'Moi. Je lui parle, moi. « Maman, on t’aime. Tu repars le 15. Et le soir, on ferme la porte. » C’est tout ?' },
        { s: 'nadia', m: 'surpris', t: 'Tu ferais ça ?' },
        { s: 'bruno', m: 'content', t: 'Je mettrai le pull au renne. Elle ne pourra rien me refuser.' },
      ],
      ending: 'porte',
    },
    fin_hotel: {
      phase: 'conclusion',
      lines: [
        { s: 'nadia', m: 'content', t: 'Une nuit d’hôtel. À vingt minutes de chez nous. Comme des fugueurs.' },
        { s: 'bruno', m: 'rire', t: 'On dira à ma mère que c’est une formation. Sur… les cloisons.' },
      ],
      ending: 'hotel',
    },
    fin_verveine: {
      phase: 'conclusion',
      lines: [
        { s: 'bruno', m: 'neutre', t: 'Patienter. D’accord. Elle partira bien un jour.' },
        { s: 'narr', t: 'Nadia ne dit rien. Elle sort son planning de gardes et ajoute, au crayon, deux nuits de plus. Le coussin reste au milieu du canapé.' },
      ],
      ending: 'verveine',
    },
  },
  endings: {
    porte: {
      title: 'Le pull au renne',
      kind: 'reussite',
      stars: 3,
      text: [
        'Bruno a mis le pull au renne. Il a parlé à sa mère, dans la cuisine, devant la machine à pain. « Maman, on t’aime. Ton appartement est sec le 15. Et le soir, après 21 h, on ferme notre porte. »',
        'Ginette a pleuré un peu. Puis elle a dit : « Ton père aussi fermait la porte. Je croyais que tu ne savais pas faire. » Elle est repartie le 15, avec la machine à pain, et un bisou à Nadia. Un vrai.',
        'Le soir du 15, Nadia a remis l’affiche « ZONE CÂLINS » sur le frigo. Bruno a remis le pull au placard. Pas tout au fond.',
      ],
      diagnosis: 'Différenciation réussie : Bruno pose lui-même la limite à sa mère, sans culpabilité excessive. Nadia n’est plus seule à porter le conflit. Très bel aboutissement.',
      invoice: '100 €, tarif couple. Avec, glissée dans l’enveloppe, une recette de pain de Ginette. « Elle insiste. »',
      reward: { icon: '🦌', name: 'Le pull au renne', desc: 'Une photo de Bruno dans le pull. Au dos, de l’écriture de Nadia : « Le jour où il a dit non. »' },
    },
    hotel: {
      title: 'Les fugueurs de Roanne',
      kind: 'progres',
      stars: 2,
      text: [
        'Nadia et Bruno ont pris une chambre d’hôtel près de la gare de Roanne, un samedi soir. Ils ont dit à Ginette que c’était une formation. Elle a demandé sur quoi. Bruno a dit « les cloisons ». Elle a hoché la tête.',
        'Ils ont dîné, ils ont ri, ils ont dormi l’un contre l’autre. Personne n’a frappé. Personne n’a proposé de verveine. Nadia a dit que c’était « le silence le plus romantique de sa vie ».',
        'Ginette est toujours là. Mais ils ont un projet : une « formation » par mois. Le problème de fond attend la prochaine séance.',
      ],
      diagnosis: 'Retrouvailles réussies, contournement du conflit familial. Le couple se protège, mais la limite n’est pas encore posée.',
      invoice: '100 €, tarif couple. Payés avec la monnaie du minibar, ce qui fait beaucoup de pièces.',
      reward: { icon: '🗝️', name: 'La clé de la chambre 12', desc: 'Une vraie clé d’hôtel, avec un gros porte-clés en bois. Ils ont « oublié » de la rendre.' },
    },
    verveine: {
      title: 'Verveine, 22 h',
      kind: 'rate',
      stars: 0,
      text: [
        'Ginette est restée jusqu’en mars. Le dégât des eaux était réparé depuis le 15. Personne ne lui a demandé de partir. Elle a cru qu’on avait besoin d’elle.',
        'Nadia a fait des gardes en plus. Bruno a corrigé des copies tard. Ils se sont croisés dans la cuisine, à 6 h, autour de la machine à pain.',
        'Tous les soirs, à 22 h, toc toc : « Une petite tisane, les enfants ? » Ils ont fini par dire oui. Ils boivent la verveine en silence, tous les trois.',
      ],
      diagnosis: 'Le conseil a validé l’évitement de part et d’autre. Le conflit n’est pas posé, il infuse. Le couple s’est éloigné à nouveau.',
      invoice: '100 €, tarif couple. Réglés par chèque, chacun la moitié. Deux chèques.',
      reward: { icon: '🫖', name: 'Le sachet de verveine', desc: 'Un sachet de tisane, retrouvé dans votre salle d’attente. Personne ne sait qui l’a laissé. Tout le monde le sait.' },
    },
  },
}
