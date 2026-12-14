import type { Patient } from '../../../engine/types'
import { gerard } from '../gerard'

/**
 * GÉRARD — Séance de suivi (semaine 2)
 * Le fils de Gérard et Sylvie revient vivre à la maison « quelques semaines » (rupture avec la fabricante de kombucha).
 * Le nid se remplit à nouveau, et Gérard ne sait plus quelle est sa place : il se remet à tout réparer,
 * y compris son fils. Il faut l'aider à être là sans tout prendre en charge.
 */
export const gerard2: Patient = {
  id: 'gerard2',
  suiteDe: 'gerard',
  name: 'Gérard Lambrequin',
  age: '61 ans',
  job: 'Chef d’atelier à la retraite',
  archetype: 'Séance de suivi',
  motif: '« Rappelle pour un suivi. A précisé : “Ce n’est plus les poubelles. C’est l’inverse.” »',
  difficulty: 2,
  file: [
    'Deuxième rendez-vous. Le fils du couple vient de revenir vivre à la maison, « pour quelques semaines ».',
    'Gérard a apporté une boîte à outils. Il dit que c’est « au cas où ».',
  ],
  characters: gerard.characters,
  decor: { time: 'matin', accent: '#E07A5F', seat: 'fauteuil', props: ['sac-poubelle'] },
  startGauges: { confiance: 45, bienEtre: 35, relation: 40 },
  clues: {
    retour: 'Leur fils est revenu à la maison après une rupture. Il dort dans son ancienne chambre, sous un poster de 2009.',
    reparer: 'Gérard veut « réparer » son fils comme il répare la tondeuse.',
    place: 'Il a peur, encore, de ne servir à rien si on n’a pas besoin de lui.',
    sylvie: 'Sylvie lui a dit : « Il n’a pas besoin d’un mécanicien. Il a besoin d’un père. »',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Gérard est de retour pour la suite du suivi. La boîte à outils est restée dans la voiture, cette fois. Il le précise fièrement.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_vase' }, t: 'Gérard entre avec un bol de travers sous le bras, « pour la salle d’attente ». Il a l’air bien. Un peu agité, mais bien.' },
        { s: 'gerard', m: 'content', if: { flag: 's1_vase' }, t: 'Avec Sylvie, ça va. On fait de la poterie le jeudi. Fabrice m’appelle « mon petit oiseau ». Je me suis fait une raison.' },
        { s: 'narr', if: { flag: 's1_tri' }, t: 'Gérard entre, son sac transparent à la main. Toujours vide. Il le pose sur le fauteuil, comme un vieux compagnon.' },
        { s: 'gerard', m: 'content', if: { flag: 's1_tri' }, t: 'Le tri des émotions, ça avance. On a fait trois bacs. Sylvie a pris le jaune, j’ai pris le gris. On discute encore du vert.' },
        { s: 'narr', if: { flag: 's1_chaussettes' }, t: 'Gérard entre. Chaussettes noires. Identiques. Il en reste trente-huit paires à la maison. Il évite votre regard.' },
        { s: 'gerard', m: 'gene', if: { flag: 's1_chaussettes' }, t: 'Les chaussettes, ça n’a rien réglé. Sylvie a dit que j’avais « résolu le mauvais problème avec beaucoup d’efficacité ».' },
        { s: 'narr', if: { flag: 's1_huissier' }, t: 'Gérard entre avec une enveloppe à en-tête d’huissier. Une facture. Il la pose sur la table basse sans un mot.' },
        { s: 'gerard', m: 'gene', if: { flag: 's1_huissier' }, t: 'Mon beau-frère ne me parle plus. Sylvie, si. Elle trouve que le procès-verbal était « finalement assez romantique ». Je ne comprends pas les femmes.' },
        { s: 'narr', if: { flag: 's1_gene' }, t: 'Gérard entre. Il sent légèrement l’après-rasage. Il s’assoit en vous faisant un signe de tête très digne.' },
        { s: 'gerard', m: 'gene', if: { flag: 's1_gene' }, t: 'On a beaucoup ri, avec Sylvie, de l’histoire du bac jaune. Enfin, elle a ri. Moi, j’ai fini par rire. Au bout d’une semaine.' },
        { s: 'narr', if: { flag: 's1_duel' }, t: 'Gérard entre, les mains un peu grises de terre. Il a l’air de quelqu’un qui a perdu un duel et gagné un ami.' },
        { s: 'gerard', m: 'rire', if: { flag: 's1_duel' }, t: 'Fabrice et moi, on est copains, maintenant. Il m’a appris à centrer la terre. Je n’y arrive pas, mais on rigole.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Gérard entre, un peu prudent, comme s’il entrait dans une pièce où quelqu’un a déjà craqué. Il vous sourit gentiment.' },
        { s: 'gerard', m: 'gene', t: 'Bref. Je ne viens pas pour Sylvie. Je viens parce que notre fils est revenu à la maison. Lundi. Avec trois sacs et une plante.' },
        { s: 'gerard', m: 'pensif', t: 'La maison est pleine, à nouveau. Et je devrais être content. Je suis content. Mais je ne sais plus où me mettre.' },
      ],
      choices: [
        { t: 'Revenu à la maison ? Racontez-moi.', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'retour' },
        { t: 'Vous vous étiez plaint que la maison était vide. Problème réglé, non ?', tag: 'absurde', fx: { bienEtre: 5, confiance: -5 }, next: 'regle' },
        { t: 'Vous ne savez plus où vous mettre. C’est-à-dire ?', tag: 'ecoute', fx: { comprehension: 10, relation: 10 }, next: 'ou_me_mettre' },
      ],
    },
    regle: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'rire', t: 'Ha ! C’est ce que Sylvie a dit. « Tu voulais du bruit, tu as du bruit. » Il écoute de la musique à 2 h du matin. Avec des basses.' },
        { s: 'gerard', m: 'triste', t: 'Mais ce n’est pas le même bruit qu’avant. Avant, il avait besoin de moi. Là, il ne demande rien. Il reste dans sa chambre. Et moi, je tourne autour.' },
      ],
      next: 'retour',
    },
    ou_me_mettre: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Je passe devant sa porte dix fois par jour. Je frappe. Je propose des trucs. « Tu veux que je regarde ton vélo ? » « Tu veux que je change ton ampoule ? » Son ampoule marche très bien.' },
      ],
      fx: { clues: ['place'] },
      next: 'retour',
    },
    retour: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'triste', t: 'Il s’est séparé. La fille au kombucha. Elle est partie en Ardèche avec un apiculteur. Il n’a pas voulu en parler. Il a juste dit « c’est fini, papa ».' },
        { s: 'gerard', m: 'neutre', t: 'Alors j’ai fait ce que je sais faire. J’ai fait une liste. Réparer son vélo, lui trouver un appartement, lui trouver un travail mieux payé, lui trouver… quelqu’un. Ma voisine a une nièce.' },
      ],
      fx: { clues: ['retour', 'reparer'] },
      choices: [
        { t: 'Vous voulez le réparer. Comme la tondeuse.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['tondeuse'] }, next: 'tondeuse' },
        { t: 'La nièce de la voisine ? C’est un peu tôt, peut-être.', tag: 'direct', fx: { comprehension: 5, bienEtre: 5 }, next: 'tondeuse' },
        { t: 'Excellente liste. Commencez par l’appartement, c’est le plus urgent.', tag: 'conseil', fx: { comprehension: -10, confiance: 5 }, next: 'fin_liste' },
      ],
    },
    tondeuse: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'surpris', t: 'Comme la tondeuse… Oui. C’est exactement ça. Quand quelque chose ne va pas, je démonte, je trouve la pièce, je remonte.' },
        { s: 'gerard', m: 'triste', t: 'Mais lui, je ne trouve pas la pièce. Et s’il n’a pas besoin que je le répare… à quoi je sers ? On revient au même problème, hein. Les poubelles.' },
        { s: 'gerard', m: 'pensif', t: 'Sylvie m’a dit hier : « Il n’a pas besoin d’un mécanicien. Il a besoin d’un père. » Je n’ai pas su quoi répondre. Je suis allé tondre. En janvier.' },
      ],
      fx: { clues: ['place', 'sylvie'] },
      choices: [
        { t: 'Qu’est-ce que ça voudrait dire, pour vous, être juste un père, là ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5, set: ['pere'] }, next: 'pere' },
        { t: 'Vous avez le droit d’être triste pour lui. Sans rien réparer.', tag: 'empathie', fx: { relation: 15, bienEtre: 10, set: ['triste'] }, next: 'pere' },
        { t: '(Silence.)', tag: 'silence', fx: { relation: 10 }, next: 'pere' },
      ],
    },
    pere: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Mon père à moi, quand j’avais du chagrin, il m’emmenait à l’atelier. On ne parlait pas. Il me donnait une planche et un rabot. Au bout d’une heure, ça allait mieux.' },
        { s: 'gerard', m: 'surpris', t: 'Il ne m’a jamais demandé ce que j’avais. Il était juste… à côté. Avec un rabot.' },
      ],
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'gerard', m: 'neutre', t: 'Alors ? Qu’est-ce que je fais, docteure ? Je vous préviens, j’ai rangé ma liste. Enfin, elle est dans ma poche. Pliée.' }],
      choices: [
        { t: 'Proposez-lui un truc à faire ensemble, sans but. Comme votre père avec le rabot. Et ne réparez rien.', tag: 'ecoute', next: 'fin_atelier_b' },
        { t: 'Dites-lui simplement que vous êtes content qu’il soit là. Même triste.', tag: 'empathie', next: 'fin_atelier_b' },
        { t: 'Donnez-lui la liste. Ça le motivera.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_liste' },
      ],
    },
    fin_atelier_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'comprehension', min: 40 }, { any: [{ flag: 'pere' }, { flag: 'triste' }] }] }, next: 'fin_atelier' }],
      else: 'fin_coloc',
    },
    fin_atelier: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Être à côté. Avec un rabot. Sans demander. Sans réparer.' },
        { s: 'gerard', m: 'content', t: 'On a un vieux banc dans le garage. Il était à mon père. Je vais lui demander de m’aider à le poncer. Et je ne dirai rien. Enfin, j’essaierai.' },
      ],
      ending: 'atelier',
    },
    fin_coloc: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'D’accord. Je vais essayer. Lui dire que je suis content. Ce n’est pas mon fort, les phrases sans outils.' },
        { s: 'gerard', m: 'gene', t: 'Et je vais arrêter de proposer de changer son ampoule. Au moins ça.' },
      ],
      ending: 'coloc',
    },
    fin_liste: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'content', t: 'Très bien ! Appartement, travail, vélo. Je m’y mets dès ce soir. Il va voir ce qu’il va voir.' },
        { s: 'narr', t: 'Il repart d’un pas décidé. Vous imaginez un jeune homme triste recevoir, sous sa porte, un planning de reconstruction en douze étapes. Vous frissonnez.' },
      ],
      ending: 'liste',
    },
  },
  endings: {
    atelier: {
      title: 'Le banc de grand-père',
      kind: 'reussite',
      stars: 3,
      text: [
        'Samedi, Gérard a demandé à son fils de l’aider à poncer le vieux banc. Ils ont poncé pendant deux heures. Sans parler.',
        'Vers la fin, le fils a dit : « Elle me manque, tu sais. » Gérard n’a rien réparé. Il a dit : « Je sais. » Et il a continué à poncer. Le fils a pleuré un peu. Gérard aussi, mais il a dit que c’était la sciure.',
        'Le banc est dans le jardin, maintenant. Ils s’y assoient le soir. Sylvie les appelle « les deux rabots ».',
      ],
      diagnosis: 'Passage d’une aide « réparatrice » à une présence. Gérard a transmis ce que son propre père lui avait donné : être à côté. Très beau travail.',
      invoice: '60 €. Plus un petit morceau de bois poncé, très doux. « Pour votre bureau. Pour les mains des patients nerveux. »',
      reward: { icon: '🪵', name: 'Le copeau du banc', desc: 'Un morceau de chêne poncé par deux générations. Très doux sous les doigts.' },
    },
    coloc: {
      title: 'Colocation père-fils',
      kind: 'progres',
      stars: 2,
      text: [
        'Gérard a dit à son fils qu’il était content qu’il soit là. Ça a fait un drôle de silence. Puis le fils a dit « Merci, papa », et il est retourné dans sa chambre.',
        'Gérard a arrêté de frapper à sa porte dix fois par jour. Il frappe trois fois. C’est un progrès.',
        'L’ampoule n’a jamais été changée. Elle marchait très bien.',
      ],
      diagnosis: 'Prise de conscience réelle du besoin de « réparer ». Il reste à trouver comment être présent autrement qu’avec des mots, ce qui n’est pas son fort.',
      invoice: '60 €. En pièces de deux euros. Il en reste toujours beaucoup, à la maison.',
      reward: { icon: '💡', name: 'L’ampoule qui marchait', desc: 'Gérard l’a quand même changée, en cachette. Il vous a apporté l’ancienne. Elle marche.' },
    },
    liste: {
      title: 'Le plan de reconstruction',
      kind: 'rate',
      stars: 0,
      text: [
        'Gérard a glissé sous la porte de son fils un plan en douze étapes : vélo, appartement, CV, nièce de la voisine.',
        'Le fils est parti chez un copain trois jours plus tard. Il a laissé un mot : « Je t’aime, papa, mais je ne suis pas une tondeuse. »',
        'Gérard a encadré le mot. Il ne sait pas encore s’il est vexé ou ému. Sylvie dit que c’est les deux.',
      ],
      diagnosis: 'Le schéma « réparer pour exister » a pris le dessus. Il faudra y revenir, avec douceur.',
      invoice: '60 €. Avec un post-it : « Étape 13 : revenir voir la docteure. »',
      reward: { icon: '🗒️', name: 'Le plan en douze étapes', desc: 'Étape 7 : « trouver une copine (voir nièce voisine) ». Barré au feutre par Sylvie.' },
    },
  },
}
