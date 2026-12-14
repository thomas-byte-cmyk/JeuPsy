import type { Patient } from '../../engine/types'

/**
 * CLÉMENCE — La reine du contrôle
 * Ce qu'elle dit : Hugo trouve qu'elle contrôle tout (il n'a pas respecté la deadline pour le prouver).
 * Ce qui se passe vraiment : enfant « parentifiée » d'une mère désorganisée. Le contrôle,
 * c'est la sécurité. Le désir, chez elle, attend une ligne dans le calendrier.
 * Piège : suivre son ordre du jour fait plaisir… et mène à une séance parfaitement inutile.
 */
export const clemence: Patient = {
  id: 'clemence',
  name: 'Clémence Agendat',
  age: '34 ans',
  job: 'Cheffe de projet « Excellence opérationnelle »',
  archetype: 'La reine du contrôle',
  motif: '« Souhaite optimiser son lâcher-prise. A demandé un créneau de 47 minutes. »',
  difficulty: 2,
  file: [
    'En couple avec Hugo depuis 6 ans. Pas d’enfants (« pas avant le T3 2028 »).',
    'A envoyé un mail de confirmation, puis un mail pour confirmer la réception du mail de confirmation.',
    'Est arrivée à 13 h 52 et a attendu devant la porte jusqu’à 14 h 00 pile.',
  ],
  characters: {
    clemence: {
      name: 'Clémence',
      color: '#C8553D',
      look: {
        skin: '#F6D2B8',
        hair: '#3B2A22',
        hairStyle: 'chignon',
        outfit: '#2F3E46',
        outfit2: '#F4F1DE',
        accessories: ['lunettes', 'collier'],
        build: 'fin',
      },
    },
  },
  decor: { time: 'aprem', accent: '#7FA7A0', seat: 'fauteuil', props: ['agenda', 'chronometre'] },
  startGauges: { confiance: 40, bienEtre: 30, relation: 25 },
  clues: {
    gantt: 'Elle a organisé une « soirée spontanée » avec un diagramme de Gantt.',
    livrable: 'Hugo a dit qu’il se sentait « comme un livrable ».',
    aubergine: 'Leur intimité est planifiée le mardi et le samedi (code couleur aubergine).',
    envie: 'Elle ne sait pas reconnaître son envie : elle regarde le calendrier.',
    enfance: 'Enfant, elle gérait la maison : sa mère oubliait tout. Parfois, elle.',
    effondrement: 'Si elle ne prévoit pas, elle croit que tout va s’effondrer.',
  },
  // Quand Clémence revient (la consultation est rejouée).
  retour: {
    '*': [
      { s: 'narr', t: 'Clémence est de retour. 14 h 00 et 0 seconde, encore. Elle a mis à jour son ordre du jour : il porte désormais la mention « Version 2 (définitive) (vraiment) ».' },
    ],
    surprise: [
      { s: 'narr', t: 'Clémence est de retour. Elle arrive à 14 h 03. Trois minutes de retard. Elle ne s’excuse pas. Elle a l’air presque fière.' },
      { s: 'clemence', m: 'content', t: 'J’ai raté une roue dans un parc, la nuit. C’était… non planifié. Je voulais vous en parler. Mais dans l’ordre, quand même.' },
    ],
    creneau: [
      { s: 'narr', t: 'Clémence est de retour. Elle sort son agenda et vous montre, sans un mot, un rectangle blanc le jeudi soir. Il y a une tache de glace dessus.' },
      { s: 'clemence', m: 'gene', t: 'Je n’ai rien noté dans le rectangle. C’est très difficile. J’aimerais qu’on en parle. J’ai préparé un ordre du jour pour ça.' },
    ],
    tableur: [
      { s: 'narr', t: 'Clémence est de retour, avec une clé USB. Le tableur « Choses que je ne contrôle pas » compte maintenant 389 lignes.' },
      { s: 'clemence', m: 'pensif', t: 'Ligne 215 : « la séance de la dernière fois ». J’ai pensé que ça méritait une deuxième itération.' },
    ],
    agenda: [
      { s: 'narr', t: 'Clémence est de retour. Évidemment : elle a bloqué tous les mardis jusqu’en 2031. Hugo n’a toujours pas rendu ses trois exemples.' },
    ],
    feedback: [
      { s: 'narr', t: 'Clémence est de retour. Elle vous tend une feuille : « Plan d’amélioration suite au retour d’expérience du 14/12 ». Il y a une case « fait » à côté de « silence non justifié ».' },
      { s: 'clemence', m: 'neutre', t: 'Je vous laisse une seconde chance. C’est écrit dans mon process.' },
    ],
    fenetre: [
      { s: 'narr', t: 'Clémence est de retour. Sans agenda. Elle tient un post-it sur lequel elle a écrit « mardi, psy, 14 h ? », avec un point d’interrogation. Ses mains tremblent un peu.' },
      { s: 'clemence', m: 'gene', t: 'La gardienne m’a rendu mon agenda. Je ne l’ai pas rouvert. Enfin, une fois. Bon, trois fois.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 1,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Elle entre à 14 h 00 et 0 seconde. Elle vérifie sa montre, puis la pendule du cabinet, puis vous regarde comme si vous étiez en retard de quelque chose.' },
        { s: 'clemence', m: 'content', t: 'Bonjour. Parfait. J’ai pris la liberté de préparer un ordre du jour.' },
        { s: 'narr', t: 'Elle vous tend une feuille plastifiée : « 1. Présentation (4 min) — 2. Exposé du problème (6 min) — 3. Vos questions, pertinentes (12 min) — 4. Émotion, facultatif (3 min) — 5. Plan d’action (15 min) — 6. Feedback (2 min) ».' },
        { s: 'clemence', m: 'neutre', t: 'Le problème, c’est Hugo. Il dit que je contrôle tout. Je lui ai demandé trois exemples concrets d’ici vendredi.' },
        { s: 'clemence', m: 'colere', t: 'Il n’a pas respecté la deadline. Ce qui, vous en conviendrez, prouve mon point.' },
      ],
      choices: [
        { t: 'Suivons votre ordre du jour. Point 1 : présentez-vous.', tag: 'conseil', fx: { confiance: 10, bienEtre: 5, set: ['agenda'] }, next: 'ordre' },
        { t: 'Que se passerait-il si on n’utilisait pas cette feuille ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: -5 }, next: 'sans_feuille' },
        { t: '(Plier la feuille en avion. La lancer par la fenêtre.)', tag: 'absurde', fx: { confiance: -15, bienEtre: -10, patience: 10, set: ['avion'] }, next: 'avion' },
        { t: 'Vous avez l’air d’avoir beaucoup préparé cette séance.', tag: 'empathie', fx: { relation: 10, comprehension: 5 }, next: 'prepare' },
      ],
    },

    // ───────── Chemin « ordre du jour » (le piège confortable) ─────────
    ordre: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'rire', t: 'Merveilleux. Enfin quelqu’un de professionnel.' },
        { s: 'clemence', m: 'neutre', t: 'Clémence, 34 ans. Cheffe de projet. En couple avec Hugo depuis six ans, dont quatre de cohabitation optimisée.' },
        { s: 'clemence', m: 'content', t: 'Pour vous donner une idée : samedi dernier, j’ai organisé une soirée spontanée.' },
        { s: 'clemence', m: 'neutre', t: 'Avec un diagramme de Gantt. Hugo a pleuré. Je pense que c’étaient des larmes de gratitude.' },
      ],
      fx: { clues: ['gantt'] },
      choices: [
        { t: 'Une soirée spontanée… planifiée ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'gantt' },
        { t: 'Point 2, alors : exposé du problème.', tag: 'conseil', fx: { confiance: 5, patience: -5 }, next: 'point2' },
        { t: 'Des larmes de gratitude. Vous en êtes sûre ?', tag: 'direct', fx: { comprehension: 5, bienEtre: -5 }, next: 'gratitude' },
      ],
    },
    gratitude: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Sûre à… 70 %. J’ai fait un sondage. Il n’a pas répondu au sondage.' },
        { s: 'clemence', m: 'triste', t: 'Il a juste dit une phrase. Une phrase que je n’ai pas su classer.' },
      ],
      next: 'gantt',
    },
    point2: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'content', t: 'Point 2. Exposé du problème. En trois parties, comme à Sciences Po.' },
        { s: 'clemence', m: 'neutre', t: 'Un : Hugo se plaint. Deux : il se plaint sans données. Trois : en conséquence, je ne peux pas traiter sa plainte.' },
        { s: 'clemence', m: 'rire', t: 'Fin du point 2. Nous avons une minute d’avance. Je l’offre à la séance.' },
      ],
      choices: [
        { t: 'Point 3 : mes questions. Pourquoi Hugo a pleuré, selon vous ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'gantt' },
        { t: 'Point 4 : émotion, facultatif. On tente ?', tag: 'absurde', fx: { bienEtre: -5, patience: -3 }, next: 'point4' },
        { t: 'Passons directement au point 5 : plan d’action.', tag: 'conseil', fx: { confiance: 5, comprehension: -10 }, next: 'plan_action' },
      ],
    },
    point4: {
      phase: 'exploration',
      minutes: 3,
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Très bien. Trois minutes. Je lance le minuteur.' },
        { s: 'narr', t: 'Bip. Clémence fixe un point du tapis avec une concentration extrême. Elle fronce les sourcils. Elle plisse les yeux. Rien ne vient.' },
        { s: 'clemence', m: 'gene', t: 'Je n’y arrive pas. D’habitude, je pleure le dimanche à 21 h, après le planning de la semaine. C’est un créneau fixe.' },
      ],
      choices: [
        { t: 'Qu’est-ce qui vous fait pleurer, le dimanche à 21 h ?', tag: 'curiosite', fx: { comprehension: 15, relation: 10 }, next: 'dimanche' },
        { t: 'Tant pis. Point 5 : plan d’action.', tag: 'conseil', fx: { comprehension: -5 }, next: 'plan_action' },
      ],
    },
    dimanche: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Le dimanche soir, tout est prêt. Les repas, les réunions, les anniversaires, les pneus d’hiver.' },
        { s: 'clemence', m: 'triste', t: 'Et pendant une seconde, je me dis : si j’ai oublié quelque chose… tout va s’écrouler.' },
        { s: 'clemence', m: 'larmes', t: 'Oh. Tiens. Il n’est pas 21 h.' },
      ],
      fx: { clues: ['effondrement'], bienEtre: 5 },
      next: 'enfance',
    },
    plan_action: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'rire', t: 'Point 5. Enfin. Je propose : un, Hugo me fournit ses trois exemples sous huitaine. Deux, nous faisons un point d’étape mensuel.' },
        { s: 'clemence', m: 'content', t: 'Trois, je reviens vous voir tous les mardis à 14 h jusqu’en 2031. J’ai déjà bloqué les créneaux. Point 6 : feedback. Je vous mets cinq étoiles.' },
        { s: 'narr', t: 'Elle range sa feuille plastifiée, se lève à 14 h 47 précises et part ravie. Vous avez l’impression d’avoir assisté à une réunion très efficace sur rien.' },
      ],
      ending: 'agenda',
    },

    // ───────── Chemin « sans feuille » ─────────
    sans_feuille: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'panique', t: 'Sans… la feuille ?' },
        { s: 'clemence', m: 'panique', t: 'Eh bien, on… on parlerait. Au hasard. Comme des… comme des bêtes.' },
        { s: 'clemence', m: 'gene', t: 'Pardon. Je suis un peu tendue. J’avais noté « être détendue » à 14 h 05 et il est 14 h 06.' },
      ],
      choices: [
        { t: 'Vous vous êtes notée « être détendue » ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'detente' },
        { t: 'Prenez le temps qu’il vous faut. On n’est pas pressées.', tag: 'empathie', fx: { relation: 10, bienEtre: 5 }, next: 'pas_pressees' },
        { t: '(Ne rien dire. Attendre.)', tag: 'silence', fx: { relation: 5 }, next: 'silence1' },
      ],
    },
    pas_pressees: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'surpris', t: '« On n’est pas pressées. » Personne ne m’a jamais dit ça.' },
        { s: 'clemence', m: 'pensif', t: 'Hugo dit souvent « on a le temps ». Ça me rend folle. Comment il le sait ? Il a regardé ?' },
      ],
      next: 'gantt',
    },
    detente: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Évidemment. J’ai aussi un moment de détente quotidien, de 15 h 40 à 15 h 55.' },
        { s: 'clemence', m: 'content', t: 'Respiration (4 min). Étirement (3 min). Rêvasser (5 min), thème : la mer. Et trois minutes de battement.' },
      ],
      choices: [
        { t: 'Et ça marche ?', tag: 'direct', fx: { comprehension: 10 }, next: 'ca_marche' },
        { t: 'Qu’est-ce qui se passe si la détente déborde ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: -5 }, next: 'deborde' },
        { t: 'Rêvasser, thème la mer… C’est très beau, en fait.', tag: 'empathie', fx: { relation: 10 }, next: 'ca_marche' },
      ],
    },
    ca_marche: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Non. Je rêvasse au planning de la semaine. Mais avec la mer en fond d’écran.' },
        { s: 'clemence', m: 'triste', t: 'Hugo, lui, il rêvasse n’importe quand. Il regarde le plafond et il sourit. Ça m’angoisse terriblement.' },
      ],
      next: 'gantt',
    },
    deborde: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'panique', t: 'Déborde ? Ça ne déborde pas. C’est pour ça qu’il y a les trois minutes de battement.' },
        { s: 'clemence', m: 'pensif', t: 'Une fois, ça a débordé. J’étais petite. On a attendu ma mère devant l’école jusqu’à 19 h. Mon frère et moi.' },
        { s: 'clemence', m: 'neutre', t: 'Elle avait « perdu la notion du temps ». C’est ce qu’elle disait. Elle la perdait souvent, la notion.' },
      ],
      fx: { comprehension: 10 },
      next: 'enfance',
    },
    silence1: {
      phase: 'discussion',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. La pendule fait tic. Puis tac. Clémence la regarde avec l’air de quelqu’un qui va lui demander de se taire.' },
        { s: 'clemence', m: 'gene', t: '…Vous attendez quoi ? Le silence n’est pas à l’ordre du jour.' },
      ],
      choices: [
        { t: '(Continuer à ne rien dire. Sourire doucement.)', tag: 'silence', fx: { relation: 10, comprehension: 10, bienEtre: -5 }, next: 'silence2' },
        { t: 'Le silence vous met mal à l’aise ?', tag: 'curiosite', fx: { comprehension: 5 }, next: 'malaise' },
      ],
    },
    silence2: {
      phase: 'exploration',
      scene: 'dim',
      minutes: 5,
      lines: [
        { s: 'narr', t: 'Le silence s’étire. Clémence décroise les jambes, les recroise, réajuste ses lunettes, vérifie que son stylo est toujours un stylo.' },
        { s: 'clemence', m: 'triste', t: 'Ma mère aussi, elle ne disait rien. Pas comme vous. Elle oubliait de dire. Elle oubliait tout.' },
        { s: 'clemence', m: 'larmes', t: 'Pourquoi je vous raconte ça ? Ce n’était pas prévu.' },
      ],
      fx: { set: ['silence_profond'] },
      next: 'enfance',
    },
    malaise: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'gene', t: 'Le silence, c’est du temps non facturé. Pardon. Non optimisé.' },
        { s: 'clemence', m: 'neutre', t: 'Hugo adore le silence. Il dit que c’est là qu’il y a « de la place ». De la place pour quoi ? Personne ne remplit jamais cette place.' },
      ],
      next: 'gantt',
    },

    // ───────── Chemin « préparation » ─────────
    prepare: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'content', t: 'Évidemment. J’ai même préparé vos questions. Pour vous faire gagner du temps.' },
        { s: 'narr', t: 'Elle sort une deuxième feuille plastifiée. Celle-ci est intitulée « Questions de la psychologue (proposition) ».' },
      ],
      choices: [
        { t: 'Montrez-moi les questions que vous avez préparées pour moi.', tag: 'curiosite', fx: { comprehension: 5, bienEtre: 5 }, next: 'questions' },
        { t: 'Parlez-moi plutôt de Hugo.', tag: 'curiosite', fx: { comprehension: 5 }, next: 'gantt' },
        { t: '(Ne rien dire. Attendre.)', tag: 'silence', fx: { relation: 5 }, next: 'silence1' },
      ],
    },
    questions: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Question 1 : « Comment vous sentez-vous ? » Réponse prévue : bien.' },
        { s: 'clemence', m: 'neutre', t: 'Question 2 : « Parlez-moi de votre enfance. » Réponse prévue : RAS, voir question 1.' },
        { s: 'clemence', m: 'gene', t: 'Question 3 : « Pourquoi Hugo a-t-il pleuré samedi ? » Réponse prévue : …' },
        { s: 'clemence', m: 'pensif', t: 'Tiens. Je n’avais rien prévu pour celle-là.' },
      ],
      fx: { comprehension: 5 },
      choices: [
        { t: 'Alors improvisons. Pourquoi Hugo a-t-il pleuré samedi ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'gantt' },
        { t: 'Revenons à la question 2. L’enfance. « RAS », vraiment ?', tag: 'direct', fx: { comprehension: 10, bienEtre: -10 }, next: 'ras' },
      ],
    },
    ras: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'colere', t: 'RAS. Rien à signaler. Une enfance parfaitement… gérée.' },
        { s: 'clemence', m: 'pensif', t: 'Par moi, surtout. Mais gérée.' },
      ],
      next: 'enfance',
    },

    // ───────── Chemin « avion » ─────────
    avion: {
      phase: 'discussion',
      scene: 'paper-plane',
      lines: [
        { s: 'narr', t: 'L’avion de papier plane avec une grâce surprenante, effectue un looping au-dessus du ficus et disparaît dans la cour.' },
        { s: 'clemence', m: 'surpris', t: '…' },
        { s: 'clemence', m: 'surpris', t: 'J’en ai trois autres. Plastifiées.' },
        { s: 'clemence', m: 'pensif', t: 'Mais… pourquoi c’était aussi agréable à regarder ?' },
      ],
      choices: [
        { t: 'Qu’avez-vous ressenti en le voyant s’envoler ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: 10 }, next: 'envol' },
        { t: 'Pardon. Je ne sais pas ce qui m’a pris.', tag: 'empathie', fx: { confiance: 10 }, next: 'excuse' },
        { t: 'On en lance une autre ?', tag: 'absurde', fx: { bienEtre: 10, set: ['avion2'] }, next: 'deuxieme_avion' },
      ],
    },
    envol: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'panique', t: 'De la panique. Évidemment. Une feuille plastifiée, ça coûte 0,40 €.' },
        { s: 'clemence', m: 'pensif', t: 'Et puis… du vent. Comme quand j’étais petite. Avant que je doive tout gérer à la maison.' },
      ],
      fx: { comprehension: 10 },
      next: 'enfance',
    },
    excuse: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'surpris', t: 'Vous aussi, vous perdez le contrôle ?' },
        { s: 'clemence', m: 'content', t: 'C’est… étrangement rassurant. Vous êtes diplômée et vous lancez des avions. Il y a de l’espoir pour moi.' },
      ],
      fx: { relation: 10 },
      next: 'gantt',
    },
    deuxieme_avion: {
      phase: 'discussion',
      scene: 'paper-plane',
      lines: [
        { s: 'narr', t: 'Clémence hésite. Elle sort une feuille. La plie. Avec des plis parfaitement symétriques, évidemment. Elle la lance.' },
        { s: 'narr', t: 'L’avion fait trois mètres et s’écrase dans la corbeille. Clémence éclate de rire. Un vrai rire, un peu rouillé.' },
        { s: 'clemence', m: 'rire', t: 'C’est complètement improductif. C’est la meilleure chose que j’ai faite de la semaine.' },
      ],
      fx: { relation: 15, confiance: 15 },
      next: 'gantt',
    },

    // ───────── Hub : Hugo et la soirée spontanée ─────────
    gantt: {
      phase: 'exploration',
      fx: { clues: ['gantt', 'livrable'] },
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Hugo voulait « faire un truc au hasard », samedi. Le hasard, c’est juste un manque de préparation.' },
        { s: 'clemence', m: 'content', t: 'Alors j’ai planifié le hasard. 19 h : improvisation. 19 h 20 : fou rire, optionnel. 20 h : câlin spontané, douze minutes.' },
        { s: 'clemence', m: 'triste', t: 'Et Hugo a dit qu’il se sentait « comme un livrable ».' },
      ],
      choices: [
        { t: 'Ça a dû vous blesser, qu’il dise ça.', tag: 'empathie', fx: { relation: 10, bienEtre: 5 }, next: 'blesse' },
        { t: 'Et le câlin spontané… il a eu lieu ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'calin' },
        { t: 'Essayez de lâcher prise.', tag: 'conseil', fx: { confiance: -10 }, next: 'lacher' },
      ],
    },
    blesse: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Blessée ? Non. Enfin. Si.' },
        { s: 'clemence', m: 'triste', t: 'Un livrable, c’est quelque chose qu’on livre et puis on passe au suivant. J’ai peur d’être ça, moi. Quelqu’un d’efficace. Qu’on garde parce qu’elle est pratique.' },
      ],
      choices: [
        { t: 'Avez-vous l’impression qu’il faut être utile pour être aimée ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'enfance' },
        { t: 'Hugo vous a dit qu’il vous aimait pour votre efficacité ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'hugo_aime' },
      ],
    },
    hugo_aime: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Non. Il a dit qu’il m’aimait quand je ris. Le jour où j’ai renversé le gratin sur le chat.' },
        { s: 'clemence', m: 'triste', t: 'Je ris rarement. Ce n’est pas dans le planning. Le chat non plus, d’ailleurs. Il a été adopté sans concertation.' },
      ],
      choices: [
        { t: 'Et dans votre intimité, vous riez ?', tag: 'direct', fx: { comprehension: 10, bienEtre: -5 }, next: 'intime' },
        { t: 'Qu’est-ce qui vous empêche de rire plus souvent ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'enfance' },
      ],
    },
    calin: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Il a eu lieu. À 20 h 04. Hugo était en retard, il cherchait le chargeur de son téléphone.' },
        { s: 'clemence', m: 'gene', t: 'Et puis je n’arrivais pas à me détendre. J’avais « détente » à 20 h 30 et je ne voulais pas empiéter.' },
      ],
      choices: [
        { t: 'Vous planifiez aussi vos moments intimes ?', tag: 'direct', fx: { comprehension: 10 }, next: 'intime' },
        { t: 'Douze minutes, c’est précis.', tag: 'ecoute', fx: { relation: 5, bienEtre: 5 }, next: 'douze' },
      ],
    },
    douze: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'content', t: 'C’est la durée moyenne recommandée. J’ai lu une étude. Enfin, un article sur une étude. Enfin, le titre.' },
        { s: 'clemence', m: 'gene', t: 'Pour le reste, c’est pareil. Il y a des créneaux.' },
      ],
      next: 'intime',
    },
    intime: {
      phase: 'exploration',
      fx: { clues: ['aubergine'] },
      lines: [
        { s: 'narr', t: 'Clémence sort son téléphone et vous montre, sans l’ombre d’une gêne, un calendrier partagé impeccable.' },
        { s: 'clemence', m: 'neutre', t: 'Mardi et samedi. Code couleur aubergine. Hugo a proposé de remplacer par « quand on en a envie ».' },
        { s: 'clemence', m: 'surpris', t: 'Mais comment on sait qu’on en a envie, si ce n’est pas noté ?' },
      ],
      choices: [
        { t: 'Et vous, comment savez-vous que vous en avez envie ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5 }, next: 'envie' },
        { t: 'Supprimez le calendrier aubergine. Tout de suite.', tag: 'conseil', fx: { confiance: -10, bienEtre: -15 }, next: 'supprimer' },
        { t: 'Aubergine. C’est un choix… audacieux.', tag: 'absurde', fx: { bienEtre: 5, patience: -2 }, next: 'aubergine' },
      ],
    },
    aubergine: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'C’était ça ou « pêche ». Hugo a refusé « pêche ». Il riait tellement qu’il a dû s’asseoir.' },
        { s: 'clemence', m: 'pensif', t: 'Je n’ai jamais compris pourquoi. Il a dit que je comprendrais « un jour, sur internet ».' },
      ],
      choices: [
        { t: 'Hugo rit beaucoup, avec vous.', tag: 'ecoute', fx: { relation: 10 }, next: 'envie' },
        { t: 'Et vous, comment savez-vous que vous en avez envie ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'envie' },
      ],
    },
    envie: {
      phase: 'exploration',
      fx: { clues: ['envie'] },
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Comment je sais… ?' },
        { s: 'clemence', m: 'gene', t: 'Je… je ne me suis jamais posé la question. Je regarde le calendrier. S’il y a aubergine, c’est que j’en ai envie.' },
        { s: 'clemence', m: 'triste', t: 'C’est grave, docteure ? Il y a des gens qui ont envie sans calendrier ?' },
      ],
      choices: [
        { t: 'Beaucoup de gens ont besoin d’être d’abord détendus, en confiance. Le désir vient parfois après.', tag: 'ecoute', fx: { comprehension: 10, bienEtre: 15, relation: 5 }, next: 'desir_reactif' },
        { t: 'D’où vient ce besoin que tout soit prévu, à votre avis ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'enfance' },
      ],
    },
    desir_reactif: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'surpris', t: 'Après ? Le désir peut venir… après ? Ce n’est pas un prérequis ?' },
        { s: 'clemence', m: 'rire', t: 'Mais alors j’ai mal conçu tout le process ! Depuis six ans !' },
        { s: 'clemence', m: 'pensif', t: 'Pour être détendue, il faudrait que je sois sûre que rien ne va s’écrouler. Et ça, je ne l’ai jamais été. Même petite.' },
      ],
      fx: { set: ['desir_compris'] },
      next: 'enfance',
    },
    supprimer: {
      phase: 'exploration',
      scene: 'shake',
      lines: [
        { s: 'clemence', m: 'panique', t: 'Supprimer… Supprimer ?' },
        { s: 'narr', t: 'Clémence sort de son sac un sachet en papier kraft, étiqueté « Sac — crise d’angoisse — usage unique », et respire dedans avec méthode.' },
        { s: 'clemence', m: 'panique', t: 'Pardon. C’est prévu. Enfin, ce n’était pas prévu aujourd’hui, mais le sac était prévu.' },
      ],
      choices: [
        { t: 'Respirez. Personne ne va rien supprimer. Je suis allée trop vite.', tag: 'empathie', fx: { confiance: 10, bienEtre: 10 }, next: 'enfance' },
        { t: 'Vous voyez ? C’est exactement ça, le problème.', tag: 'jugement', fx: { confiance: -10, relation: -10 }, next: 'sac2' },
      ],
    },
    sac2: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'colere', t: 'Le problème ? LE problème ? Je n’ai qu’UN problème, maintenant ? Vous auriez pu le dire au point 2 !' },
        { s: 'clemence', m: 'triste', t: '…Pardon. Je crie quand on me prend en défaut. Ma mère disait que j’étais « une petite adjudante ». Elle avait besoin d’une adjudante.' },
      ],
      next: 'enfance',
    },
    lacher: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Lâcher prise. Très bien. Vous avez une procédure ? Des étapes ? Un tutoriel en PDF ?' },
      ],
      choices: [
        { t: 'Non. C’est justement le principe.', tag: 'direct', fx: { bienEtre: -10, comprehension: 5 }, next: 'principe' },
        { t: 'Oui. Étape 1 : ne rien faire pendant cinq minutes. Maintenant.', tag: 'absurde', fx: { comprehension: 5 }, next: 'rien' },
      ],
    },
    principe: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'colere', t: 'Un principe sans procédure. C’est… c’est de l’anarchie.' },
        { s: 'clemence', m: 'pensif', t: 'C’est comme ça que vivait ma mère. Sans procédure. Et c’est moi qui ramassais les morceaux.' },
      ],
      next: 'enfance',
    },
    rien: {
      phase: 'exploration',
      scene: 'dim',
      minutes: 5,
      lines: [
        { s: 'narr', t: 'Clémence pose ses mains sur ses genoux. Minute 1 : elle regarde le mur. Minute 2 : elle compte les livres de la bibliothèque (47).' },
        { s: 'narr', t: 'Minute 3 : elle redresse mentalement le cadre de votre diplôme. Minute 4 : sa jambe droite tressaute. Minute 5 : elle parle.' },
        { s: 'clemence', m: 'triste', t: 'Ma mère, elle faisait ça. Rien. Pendant des heures. Elle regardait la fenêtre.' },
        { s: 'clemence', m: 'larmes', t: 'Et moi je faisais tout le reste.' },
      ],
      fx: { comprehension: 15, set: ['exercice_rien'] },
      next: 'enfance',
    },

    // ───────── Le cœur ─────────
    enfance: {
      phase: 'exploration',
      fx: { clues: ['enfance'] },
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Quand j’avais dix ans, ma mère oubliait des choses. Les repas. Les réunions parents-profs. Les factures. Moi, parfois, à la sortie de l’école.' },
        { s: 'clemence', m: 'neutre', t: 'Alors j’ai fait des listes. Les courses, l’électricité, les anniversaires. Mon petit frère avait ses vaccins à jour grâce à un tableau Velleda.' },
        { s: 'clemence', m: 'triste', t: 'Si je ne prévois pas, docteure… qui va le faire ?' },
      ],
      choices: [
        { t: 'Vous avez dû grandir très vite.', tag: 'empathie', fx: { relation: 15, bienEtre: 10 }, next: 'grandir' },
        { t: 'Et aujourd’hui, que se passerait-il si vous oubliiez quelque chose ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'oublier' },
        { t: 'Il faut faire le deuil de cette enfance.', tag: 'conseil', fx: { confiance: -5 }, next: 'deuil' },
      ],
    },
    grandir: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'larmes', t: 'À dix ans, je savais remplir un chèque. Je ne savais pas faire la roue. Je ne sais toujours pas.' },
        { s: 'clemence', m: 'pensif', t: 'Hugo sait faire la roue. Il la fait dans le salon quand il est content. Je trouve ça dangereux pour le lustre. Et magnifique.' },
      ],
      next: 'conclusion',
    },
    oublier: {
      phase: 'conclusion',
      fx: { clues: ['effondrement'] },
      lines: [
        { s: 'clemence', m: 'panique', t: 'Tout s’effondrerait.' },
        { s: 'clemence', m: 'pensif', t: '…' },
        { s: 'clemence', m: 'pensif', t: 'Enfin. Hugo retrouverait le chargeur, je suppose. Il le retrouve toujours. Au bout d’un moment.' },
        { s: 'clemence', m: 'surpris', t: 'Il n’est pas ma mère. Il n’a jamais oublié de venir me chercher, Hugo.' },
      ],
      next: 'conclusion',
    },
    deuil: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'Le deuil. D’accord. J’ai un créneau en mars. Le 12, entre 10 h et 11 h 30.' },
        { s: 'clemence', m: 'gene', t: '…Vous voyez, c’est exactement ça que Hugo me reproche.' },
      ],
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'Il reste quatre minutes. Clémence regarde sa montre, puis — fait rare — ne la regarde plus.' },
        { s: 'clemence', m: 'neutre', t: 'Bon. Il faudrait un plan d’action. Même un petit. Même un tout petit plan de rien du tout.' },
      ],
      choices: [
        { t: 'Laissez Hugo organiser la prochaine soirée. Entièrement. Sans rien savoir à l’avance.', tag: 'ecoute', next: 'fin_hugo' },
        { t: 'Je vous propose un créneau « imprévu » par semaine. Vide. Sacré.', tag: 'conseil', next: 'fin_creneau' },
        { t: 'Point 6 : feedback. Notez cette séance de 1 à 5.', tag: 'absurde', fx: { comprehension: -10 }, next: 'feedback' },
        { t: 'Et si on lançait aussi votre agenda par la fenêtre ?', tag: 'absurde', if: { flag: 'avion' }, next: 'fenetre' },
      ],
    },
    fin_hugo: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'confiance', min: 40 }, { gauge: 'comprehension', min: 50 }] }, next: 'fin_surprise' }],
      else: 'fin_tableur',
    },
    fin_surprise: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'panique', t: 'Sans rien savoir. Ni l’heure, ni le lieu, ni le dress code ?' },
        { s: 'clemence', m: 'pensif', t: '…Hugo ne m’a jamais oubliée nulle part. Je peux peut-être lui confier un samedi. Un seul.' },
        { s: 'clemence', m: 'rire', t: 'Je vais devoir prévoir de ne rien prévoir. C’est un oxymore. J’adore les oxymores.' },
      ],
      ending: 'surprise',
    },
    fin_tableur: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'neutre', t: 'D’accord. Je vais créer un tableur des choses que je ne contrôle pas.' },
        { s: 'clemence', m: 'content', t: 'Avec une colonne « niveau d’angoisse » et un graphique. Ce sera un très beau lâcher-prise.' },
      ],
      ending: 'tableur',
    },
    fin_creneau: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { gauge: 'relation', min: 50 }, next: 'creneau_ok' }],
      else: 'fin_tableur',
    },
    creneau_ok: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Un créneau vide. Le jeudi, de 19 h à… à quand on veut.' },
        { s: 'clemence', m: 'gene', t: 'Je mets quoi, comme couleur ? Pas aubergine. Gris. Non. Blanc. Un rectangle blanc.' },
        { s: 'clemence', m: 'content', t: 'C’est le plus beau rectangle vide de ma vie.' },
      ],
      ending: 'creneau',
    },
    feedback: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Trois sur cinq. Accueil chaleureux, plante bien entretenue. En revanche : absence de livrables, pas de compte-rendu écrit.' },
        { s: 'clemence', m: 'neutre', t: 'Je vous enverrai mes remarques détaillées par mail. En pièce jointe. Format tableur.' },
      ],
      ending: 'feedback',
    },
    fenetre: {
      phase: 'conclusion',
      scene: 'paper-plane',
      lines: [
        { s: 'clemence', m: 'panique', t: 'Mon… agenda. Mon agenda papier. Cuir. 2027. Avec les onglets.' },
        { s: 'narr', t: 'Elle se lève. Elle ouvre la fenêtre. Elle tient l’agenda au-dessus du vide pendant quarante secondes. Puis elle le lâche.' },
        { s: 'clemence', m: 'rire', t: 'OH MON DIEU. Oh mon Dieu. Je n’ai aucune idée de ce que je fais demain. C’EST INCROYABLE.' },
      ],
      ending: 'fenetre',
    },
  },
  endings: {
    surprise: {
      title: 'Spontanéité non planifiée',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le samedi suivant, Hugo a organisé une soirée sans rien dire. Clémence a passé la journée à ne pas savoir. Elle a tenu. Elle a juste nettoyé le four deux fois.',
        'Il l’a emmenée faire de la roue dans un parc, à la nuit tombée. Elle a raté sa roue. Elle a ri. Le gratin n’y était pour rien, cette fois.',
        'Le mardi d’après, il n’y avait pas d’aubergine dans le calendrier. Il s’est quand même passé quelque chose. Elle ne l’a noté nulle part.',
      ],
      diagnosis: 'Hypercontrôle protecteur issu d’une parentification précoce. Premier lâcher-prise réussi, sous surveillance bienveillante d’un homme qui fait la roue.',
      invoice: 'Réglé par virement, avec pour libellé « Séance — imprévu ». Elle n’a pas demandé de reçu. C’est une première.',
      reward: { icon: '🤸', name: 'La roue ratée', desc: 'Une photo floue de Clémence à l’envers dans un parc, envoyée par Hugo avec « MERCI » en majuscules.' },
    },
    creneau: {
      title: 'Le rectangle blanc',
      kind: 'progres',
      stars: 2,
      text: [
        'Clémence a ajouté un rectangle blanc dans son calendrier, le jeudi soir. Sans titre. Sans couleur. Sans rappel.',
        'La première semaine, elle l’a regardé avec terreur. La deuxième, elle y a mangé une glace sans l’avoir prévu. La troisième, Hugo s’y est glissé.',
        'Elle revient dans un mois. Elle a dit « vers 14 h ». Vers. Elle a dit vers.',
      ],
      diagnosis: 'Exposition progressive à l’imprévu. Tolérance en hausse. Le rectangle blanc est désormais protégé par un mot de passe, mais c’est un début.',
      invoice: 'Réglé. Elle a arrondi à l’euro supérieur sans calculer le pourcentage. Vous avez vu sa main trembler.',
      reward: { icon: '⬜', name: 'Le rectangle blanc', desc: 'Une case vide découpée dans un agenda. Elle est encadrée. C’est étrangement émouvant.' },
    },
    tableur: {
      title: 'Le tableur du lâcher-prise',
      kind: 'progres',
      stars: 1,
      text: [
        'Clémence a créé un tableur « Choses que je ne contrôle pas ». Il compte 214 lignes, trois onglets et un tableau croisé dynamique.',
        'Ligne 1 : la météo. Ligne 2 : Hugo. Ligne 3 : le chat. Ligne 214 : « ce tableur ? ».',
        'C’est une forme de progrès. Bizarre, mais réelle. Hugo a ajouté une ligne 215 : « je t’aime quand même ».',
      ],
      diagnosis: 'Lâcher-prise conceptualisé mais pas encore vécu. On a transformé l’angoisse en données, ce qui, pour Clémence, est déjà une forme de tendresse.',
      invoice: 'Réglé. Avec un export PDF de la facture qu’elle vous a elle-même générée.',
      reward: { icon: '📊', name: 'Le tableur, ligne 215', desc: 'Une impression d’une seule ligne de tableur. « je t’aime quand même ».' },
    },
    agenda: {
      title: 'La séance la plus efficace du monde',
      kind: 'rate',
      stars: 0,
      text: [
        'Clémence est repartie enchantée. Elle a laissé un avis cinq étoiles en ligne : « Respect de l’ordre du jour exemplaire. »',
        'Elle a bloqué tous les mardis à 14 h jusqu’en 2031. Rien n’a changé à la maison. Hugo n’a toujours pas fourni ses trois exemples.',
        'Vous avez été, pendant 47 minutes, une excellente cheffe de projet. Ce n’était pas tout à fait le métier visé.',
      ],
      diagnosis: 'Collusion parfaite avec la défense de la patiente. Vous êtes désormais, officiellement, une ligne de son planning.',
      invoice: 'Réglé à l’avance pour les 230 prochaines séances. Votre comptable vous a appelée, inquiet.',
      reward: { icon: '📋', name: 'L’ordre du jour plastifié', desc: 'Point 4 : « Émotion (facultatif) ». Personne n’a coché la case.' },
    },
    feedback: {
      title: 'Trois étoiles sur cinq',
      kind: 'gene',
      stars: 1,
      text: [
        'Le soir même, vous avez reçu un mail de six pages intitulé « Retour d’expérience — séance du 14/12 ».',
        'Points forts : « plante en bonne santé », « fauteuil ergonomique ». Axes d’amélioration : « manque de livrables », « silence non justifié à 14 h 23 ».',
        'Vous avez noté que c’était la première fois que quelqu’un évaluait votre thérapie avec une matrice SWOT. Vous en avez parlé en supervision. Tout le monde a ri, sauf vous.',
      ],
      diagnosis: 'Retournement de cadre : la patiente évalue la thérapeute. Classique. Le livrable, c’était vous.',
      invoice: 'Réglé, avec une remise de 12 % « pour non-conformité partielle ».',
      reward: { icon: '⭐', name: 'L’avis à trois étoiles', desc: 'Imprimé et punaisé par vos soins. Par masochisme ou par humour, vous hésitez encore.' },
    },
    fenetre: {
      title: 'Défenestration d’agenda',
      kind: 'inattendu',
      stars: 2,
      text: [
        'L’agenda 2027 de Clémence a atterri dans la cour, dans le bac à fleurs de la gardienne, qui l’a lu en entier.',
        'Clémence est rentrée chez elle sans savoir ce qu’elle faisait le lendemain. Elle a appelé Hugo. Elle a dit : « Je suis libre. Je ne sais pas jusqu’à quand. »',
        'Hugo a pris sa journée. Ils ne se souviennent pas de ce qu’ils ont fait. C’est, de l’avis de tous les deux, le plus beau compliment.',
      ],
      diagnosis: 'Intervention paradoxale non recommandée par aucun manuel, mais d’une efficacité troublante. À ne pas reproduire avec des agendas d’autres patients. Ni au 5e étage.',
      invoice: 'Elle a payé en liquide, avec ce qu’elle avait sur elle. Elle n’avait pas prévu. Il manquait 4 €. Elle était ravie.',
      reward: { icon: '📒', name: 'L’agenda 2027', desc: 'Rapporté par la gardienne. Un peu de terreau entre mars et avril.' },
    },
  },
}
