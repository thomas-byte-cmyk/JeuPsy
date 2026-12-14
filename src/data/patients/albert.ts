import type { Patient } from '../../engine/types'

/**
 * ALBERT — Le patient mystérieux
 * Ce qu'il dit : un pigeon squatte son balcon, il voudrait « s'en débarrasser ».
 * Ce qui se passe vraiment : sa femme Odette est morte il y a six mois. Elle nourrissait les pigeons
 * et il râlait. Le pigeon est arrivé la semaine de l'enterrement. Il le nourrit en cachette (à la brioche,
 * comme Odette). Il n'a dit à personne qu'il était en deuil : à ses enfants, il répond « ça va ».
 *
 * Il faut ne PAS foncer sur le deuil (il se ferme) et ne PAS rester sur le pigeon (on passe à côté).
 * Le pigeon est la porte d'entrée : il faut s'y intéresser vraiment.
 */
export const albert: Patient = {
  id: 'albert',
  name: 'Albert Fougerolles',
  age: '79 ans',
  job: 'Aiguilleur SNCF à la retraite',
  archetype: 'Le patient mystérieux',
  motif: '« Problème de pigeon sur son balcon. » (La secrétaire a précisé : « Je lui ai dit qu’on n’était pas vétérinaires. Il a dit “je sais”. »)',
  difficulty: 3,
  file: [
    'Veuf depuis six mois (information transmise par son médecin traitant, pas par lui).',
    'A été aiguilleur à la gare de Roanne pendant 38 ans. « Pas un seul train dans le décor. »',
    'Est arrivé avec vingt minutes d’avance, en costume, avec une cravate, et un sachet de boulangerie.',
  ],
  characters: {
    albert: {
      name: 'Albert',
      color: '#4A6B8A',
      look: {
        skin: '#EDC4A8',
        hair: '#EDEDED',
        hairStyle: 'degarni',
        outfit: '#4B5563',
        outfit2: '#E5E7EB',
        facial: 'moustache',
        accessories: ['cravate', 'lunettes', 'beret'],
        build: 'fin',
      },
    },
  },
  decor: { time: 'soir', accent: '#6B8FB5', seat: 'fauteuil', props: ['pigeon', 'pluie'] },
  startGauges: { confiance: 25, bienEtre: 30, relation: 20 },
  clues: {
    brioche: 'Il nourrit le pigeon à la brioche. Pas du pain : de la brioche.',
    odette: 'Odette, sa femme, nourrissait les pigeons. Il râlait. Elle est morte il y a six mois.',
    arrivee: 'Le pigeon est arrivé la semaine de l’enterrement.',
    volets: 'Il n’ouvre plus les volets du salon, sauf pour le pigeon.',
    ca_va: 'À ses enfants, au téléphone, il répond toujours « ça va ».',
    croire: 'Il a honte de croire, un peu, que le pigeon est Odette.',
  },
  // Quand Albert revient (la consultation est rejouée).
  retour: {
    '*': [
      { s: 'narr', t: 'Le vieux monsieur en costume est de retour. Toujours très droit. Toujours le même sachet de boulangerie sur les genoux. Il hoche la tête, comme pour dire : « reprenons ».' },
    ],
    voyageur: [
      { s: 'narr', t: 'Albert est de retour, avec deux sachets de chez Mercier cette fois. Il vous en tend un. « Brioche. Pour vous. Le pigeon n’a pas besoin de tout. »' },
      { s: 'albert', m: 'content', t: 'Ma fille m’appelle tous les dimanches, maintenant. Elle m’a dit de revenir vous voir. Elle a dit que ça ne pouvait pas faire de mal.' },
    ],
    progres: [
      { s: 'narr', t: 'Albert est de retour, à 13 h 40, avec la photo d’Odette à Vichy. Il la pose sur la table basse, face à lui, comme pour qu’elle écoute aussi.' },
    ],
    odette: [
      { s: 'narr', t: 'Albert est de retour. Il a une plume grise accrochée à la boutonnière. Il dit qu’Odette — le pigeon — lui a « conseillé de revenir ».' },
    ],
    deratiseur: [
      { s: 'narr', t: 'Albert est de retour. Vous ne pensiez pas le revoir. Il tient un sachet de boulangerie et un dépliant de dépigeonnage, plié en quatre, jamais utilisé.' },
    ],
    ferme: [
      { s: 'narr', t: 'Albert est de retour. Il s’assoit très droit et regarde l’horloge. Il dit, très poliment : « Cette fois, on prend le temps. Si vous le voulez bien. »' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un vieux monsieur en costume impeccable s’assoit très droit. Il pose sur ses genoux un sachet de boulangerie, qu’il tient comme un objet précieux.' },
        { s: 'albert', m: 'neutre', t: 'Bonjour madame. Je ne vais pas vous déranger longtemps. C’est un problème pratique.' },
        { s: 'albert', m: 'neutre', t: 'J’ai un pigeon sur mon balcon. Il est là tous les jours, depuis six mois. Je voudrais m’en débarrasser.' },
        { s: 'albert', m: 'pensif', t: 'On m’a dit que vous étiez de bon conseil.' },
      ],
      choices: [
        { t: 'Un pigeon. Racontez-moi ce pigeon.', tag: 'curiosite', fx: { confiance: 10, comprehension: 5 }, next: 'raconte' },
        { t: 'Je peux vous donner le numéro d’une société de dépigeonnage.', tag: 'conseil', fx: { confiance: -5, comprehension: -5 }, next: 'numero' },
        { t: 'Six mois. Il s’est passé quelque chose, il y a six mois ?', tag: 'direct', fx: { confiance: -15, bienEtre: -10 }, next: 'trop_vite' },
        { t: 'Et qu’est-ce qu’il y a dans ce sachet ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'sachet' },
      ],
    },

    // ───────── DISCUSSION ─────────
    raconte: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'C’est un pigeon gris. Ordinaire. Avec une tache blanche sur l’aile gauche. Il arrive vers 8 h 10. Comme un omnibus.' },
        { s: 'albert', m: 'colere', t: 'Il roucoule. Il fait ses besoins sur la rambarde. Il me regarde à travers la vitre pendant que je bois mon café. C’est insupportable.' },
        { s: 'albert', m: 'pensif', t: 'Et il ne mange que la brioche.' },
      ],
      fx: { clues: ['brioche'] },
      choices: [
        { t: 'Il ne mange que la brioche ?', tag: 'ecoute', fx: { comprehension: 10, relation: 10 }, next: 'brioche' },
        { t: 'C’est vous qui lui donnez de la brioche ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'qui_donne' },
        { t: 'Avez-vous essayé les pics anti-pigeons ?', tag: 'conseil', fx: { patience: -3 }, next: 'pics' },
      ],
    },
    sachet: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'gene', t: 'Ça ? Rien. De la brioche. Pour… pour moi. Pour le goûter.' },
        { s: 'narr', t: 'Il serre le sachet un peu plus fort. On aperçoit, au fond, des miettes déjà coupées en petits morceaux réguliers. Très petits. Taille bec.' },
      ],
      fx: { clues: ['brioche'] },
      choices: [
        { t: 'Les morceaux sont coupés très petits, pour un goûter.', tag: 'ecoute', fx: { comprehension: 15, confiance: -5 }, next: 'qui_donne' },
        { t: 'Vous aimez la brioche ?', tag: 'curiosite', fx: { relation: 10 }, next: 'brioche' },
      ],
    },
    numero: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'surpris', t: 'Ah. Oui. Bien sûr. Merci.' },
        { s: 'narr', t: 'Il prend le papier, le plie en quatre avec une lenteur infinie, et le range dans la poche intérieure de sa veste. Il ne se lève pas.' },
        { s: 'albert', m: 'pensif', t: '…Ils font quoi, au juste, ces gens-là ? Avec les pigeons ?' },
      ],
      choices: [
        { t: 'Ils les éloignent. Sans leur faire de mal. Ça vous inquiète ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'inquiet' },
        { t: 'Ils posent des filets. C’est très efficace. Le problème sera réglé.', tag: 'conseil', fx: { bienEtre: -10 }, next: 'regle' },
      ],
    },
    regle: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Très efficace. Bien. C’est ce que je voulais.' },
        { s: 'narr', t: 'Il se lève, vous remercie avec une politesse d’un autre siècle, et sort. Le sachet de brioche est resté sur le fauteuil.' },
      ],
      ending: 'deratiseur',
    },
    inquiet: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'gene', t: 'M’inquiéter ? Pour un pigeon ? Non. Non, non.' },
        { s: 'albert', m: 'pensif', t: 'C’est juste qu’il est un peu vieux. Il a une aile qui ne se plie pas bien. Il ne trouverait peut-être pas un autre balcon. Avec de la brioche.' },
      ],
      next: 'qui_donne',
    },
    pics: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Les pics. Oui. Je les ai achetés. Ils sont dans le placard. Dans leur emballage.' },
        { s: 'albert', m: 'gene', t: 'Je ne les ai pas posés. Il faisait froid. Et puis il pleuvait. Et puis c’était dimanche. Et puis…' },
      ],
      choices: [
        { t: 'Et puis… vous n’avez pas vraiment envie qu’il parte.', tag: 'direct', fx: { comprehension: 15, confiance: -5 }, next: 'qui_donne' },
        { t: 'Il y a toujours une bonne raison de ne pas faire les choses.', tag: 'ecoute', fx: { relation: 10 }, next: 'brioche' },
      ],
    },
    trop_vite: {
      phase: 'discussion',
      scene: 'dim',
      lines: [
        { s: 'albert', m: 'colere', t: 'Je suis venu pour un pigeon, madame.' },
        { s: 'narr', t: 'Il a dit ça doucement. Mais quelque chose s’est refermé. Comme une barrière de passage à niveau.' },
      ],
      fx: { set: ['ferme'] },
      choices: [
        { t: 'Vous avez raison. Pardon. Parlez-moi de ce pigeon.', tag: 'empathie', fx: { confiance: 10 }, next: 'raconte' },
        { t: 'D’accord. Mais je crois que ce n’est pas que le pigeon.', tag: 'direct', fx: { confiance: -10, comprehension: 5 }, next: 'insiste' },
      ],
    },
    insiste: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Vous croyez beaucoup de choses, pour quelqu’un qui me connaît depuis six minutes.' },
        { s: 'albert', m: 'pensif', t: 'Bien. Je vais vous laisser travailler. Vous avez sûrement des gens avec des vrais problèmes.' },
        { s: 'narr', t: 'Il se lève, boutonne sa veste et sort. Par la fenêtre, vous le voyez s’arrêter sur le trottoir et regarder longtemps un pigeon. Puis repartir.' },
      ],
      ending: 'ferme',
    },

    // ───────── EXPLORATION ─────────
    brioche: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'pensif', t: 'La brioche. Oui. Une brioche tressée, de chez Mercier, rue de la République. Pas celle du supermarché. Il la refuse.' },
        { s: 'albert', m: 'gene', t: 'Je le sais parce que… parce que j’ai essayé. Pour voir. Une fois. Bon, trois fois.' },
        { s: 'albert', m: 'triste', t: 'Ma femme disait que les pigeons avaient du goût. Je disais que c’étaient des rats avec des ailes. On se disputait pour ça tous les matins.' },
      ],
      choices: [
        { t: 'Votre femme ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'odette' },
        { t: 'Vous vous disputiez tous les matins. Ça a l’air d’avoir été un beau rituel.', tag: 'ecoute', fx: { relation: 15, bienEtre: 5 }, next: 'odette' },
        { t: 'Les pigeons ont une excellente mémoire des visages, vous savez.', tag: 'absurde', fx: { bienEtre: 5 }, next: 'memoire' },
      ],
    },
    memoire: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'surpris', t: 'Ah bon ? Ils se souviennent des visages ?' },
        { s: 'albert', m: 'pensif', t: 'Alors il se souvient peut-être… Non. C’est ridicule.' },
        { s: 'albert', m: 'triste', t: 'Ma femme lui donnait à manger. Avant. Enfin, pas à lui. À d’autres. Il n’y avait pas de pigeon, avant.' },
      ],
      fx: { set: ['memoire'] },
      next: 'odette',
    },
    qui_donne: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'gene', t: '…Oui. C’est moi. Le matin. Juste un peu. Pour qu’il se taise. Il roucoule moins quand il mange.' },
        { s: 'albert', m: 'triste', t: 'Ma femme faisait ça. Elle donnait de la brioche aux pigeons. Moi je râlais. Je disais qu’elle allait faire venir toute la ville.' },
      ],
      fx: { clues: ['brioche'] },
      next: 'odette',
    },
    odette: {
      phase: 'exploration',
      fx: { clues: ['odette'] },
      lines: [
        { s: 'albert', m: 'neutre', t: 'Odette. Elle s’appelait Odette. Cinquante-quatre ans de mariage.' },
        { s: 'albert', m: 'triste', t: 'Elle est partie en juin. Le cœur. Comme ça, un mardi. Elle épluchait des carottes.' },
        { s: 'narr', t: 'Il lisse sa cravate. Deux fois. Elle était déjà parfaitement lisse.' },
      ],
      choices: [
        { t: '(Ne rien dire. Rester avec lui.)', tag: 'silence', fx: { relation: 15, bienEtre: 5 }, next: 'silence_odette' },
        { t: 'Et le pigeon, il est arrivé quand ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'arrivee' },
        { t: 'Je suis désolée. Comment vous en sortez-vous, depuis ?', tag: 'empathie', fx: { relation: 10, comprehension: 5 }, next: 'ca_va' },
        { t: 'Vous devriez peut-être consulter pour un deuil.', tag: 'conseil', fx: { confiance: -10, relation: -5 }, next: 'consulter' },
      ],
    },
    consulter: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'surpris', t: 'Consulter ? Mais… je suis en train de consulter, non ? C’est bien ici ?' },
        { s: 'albert', m: 'gene', t: 'J’ai dit pigeon parce que deuil, ça ne se dit pas, au téléphone. À une secrétaire. On ne dit pas ça à une secrétaire.' },
      ],
      fx: { comprehension: 10, set: ['aveu'] },
      next: 'arrivee',
    },
    silence_odette: {
      phase: 'exploration',
      scene: 'rain',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'Dehors, il commence à pleuvoir. Albert regarde la fenêtre. Vous regardez Albert. Personne ne parle, et c’est très bien comme ça.' },
        { s: 'albert', m: 'larmes', t: 'Personne ne m’a laissé me taire, depuis juin. Tout le monde parle. Les enfants, le notaire, la voisine. « Courage, Albert. » « Faut sortir, Albert. »' },
        { s: 'albert', m: 'triste', t: 'Le pigeon, lui, il ne dit rien. Enfin, il roucoule. Mais il ne dit pas « courage ».' },
      ],
      fx: { comprehension: 10 },
      next: 'arrivee',
    },
    ca_va: {
      phase: 'exploration',
      fx: { clues: ['ca_va'] },
      lines: [
        { s: 'albert', m: 'neutre', t: 'Ça va. C’est ce que je dis aux enfants. Ils appellent le dimanche. « Ça va, papa ? » « Ça va. »' },
        { s: 'albert', m: 'pensif', t: 'Ils sont loin. Lyon, Grenoble. Ils ont leurs soucis. Je ne vais pas les embêter avec… avec un pigeon.' },
      ],
      choices: [
        { t: 'Avec un pigeon… ou avec votre chagrin ?', tag: 'direct', fx: { comprehension: 15, bienEtre: -5 }, next: 'arrivee' },
        { t: 'Vous les protégez.', tag: 'ecoute', fx: { relation: 10, comprehension: 10 }, next: 'arrivee' },
      ],
    },
    arrivee: {
      phase: 'exploration',
      fx: { clues: ['arrivee', 'volets'] },
      lines: [
        { s: 'albert', m: 'pensif', t: 'Le pigeon est arrivé la semaine de l’enterrement. Le jeudi. J’avais fermé tous les volets. Je ne les ouvrais plus.' },
        { s: 'albert', m: 'pensif', t: 'Il a tapé à la vitre. Toc, toc. Avec son bec. Pendant une heure. Alors j’ai ouvert. Pour lui dire de partir.' },
        { s: 'albert', m: 'triste', t: 'Depuis, j’ouvre les volets tous les matins. Seulement ceux du salon. Pour voir s’il est là.' },
      ],
      choices: [
        { t: 'Grâce à lui, vous ouvrez les volets.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, bienEtre: 10 }, next: 'croire' },
        { t: 'Vous pensez que ce pigeon a quelque chose à voir avec Odette ?', tag: 'direct', fx: { comprehension: 10 }, next: 'croire' },
        { t: 'C’est peut-être Odette, ce pigeon.', tag: 'absurde', fx: { set: ['odette_pigeon'] }, next: 'odette_pigeon' },
      ],
    },
    odette_pigeon: {
      phase: 'exploration',
      lines: [],
      branch: [{ if: { gauge: 'relation', min: 45 }, next: 'fou_rire' }],
      else: 'vexe',
    },
    fou_rire: {
      phase: 'exploration',
      scene: 'confetti',
      lines: [
        { s: 'albert', m: 'surpris', t: '…' },
        { s: 'albert', m: 'rire', t: 'HA ! Ha ha ! Vous êtes complètement folle !' },
        { s: 'narr', t: 'Il rit. Un vrai rire, qui le plie en deux, qui lui fait monter les larmes. Il enlève ses lunettes pour s’essuyer les yeux.' },
        { s: 'albert', m: 'rire', t: 'Odette aurait adoré vous rencontrer. Elle disait la même chose. Que si elle mourait avant moi, elle reviendrait en pigeon pour m’embêter.' },
        { s: 'albert', m: 'larmes', t: 'Et je l’ai crue, madame. Un peu. Le jeudi où il a tapé à la vitre. J’ai honte. Un aiguilleur, ça croit aux horaires, pas aux pigeons.' },
      ],
      fx: { clues: ['croire'], bienEtre: 15, relation: 10, set: ['rire'] },
      next: 'conclusion',
    },
    vexe: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'colere', t: 'Vous vous moquez de moi.' },
        { s: 'albert', m: 'triste', t: 'Je ne suis pas sénile, madame. Je sais très bien que c’est un pigeon. Un pigeon gris avec une aile qui ne se plie pas.' },
        { s: 'albert', m: 'pensif', t: '…Même si, le premier jour, j’ai cru. Une seconde. J’ai honte de l’avoir cru.' },
      ],
      fx: { clues: ['croire'], confiance: -10 },
      next: 'conclusion',
    },
    croire: {
      phase: 'exploration',
      fx: { clues: ['croire'] },
      lines: [
        { s: 'albert', m: 'gene', t: 'Je vais vous dire quelque chose. Mais vous ne le direz à personne. Surtout pas à mes enfants.' },
        { s: 'albert', m: 'triste', t: 'Le premier jour, quand il a tapé… j’ai cru que c’était elle. Odette disait qu’elle reviendrait en pigeon pour m’embêter. C’était sa blague.' },
        { s: 'albert', m: 'larmes', t: 'Je sais que c’est idiot. Un aiguilleur, ça croit aux horaires. Pas aux pigeons.' },
      ],
      choices: [
        { t: 'Ce n’est pas idiot. C’est une façon de la garder un peu avec vous.', tag: 'empathie', fx: { relation: 15, bienEtre: 15 }, next: 'conclusion' },
        { t: 'Qu’est-ce que vous lui diriez, à Odette, si elle était sur ce balcon ?', tag: 'curiosite', fx: { comprehension: 15, bienEtre: 5, set: ['message'] }, next: 'message' },
      ],
    },
    message: {
      phase: 'conclusion',
      scene: 'pigeon',
      lines: [
        { s: 'albert', m: 'pensif', t: 'Ce que je lui dirais…' },
        { s: 'albert', m: 'larmes', t: 'Que j’avais tort pour les pigeons. Qu’ils ont du goût. Que la maison est trop grande. Que je mange des conserves.' },
        { s: 'albert', m: 'triste', t: 'Que je ne lui ai pas assez dit qu’elle était drôle. Elle était tellement drôle, madame.' },
        { s: 'narr', t: 'Sur le rebord de la fenêtre du cabinet, un pigeon gris se pose. Vous décidez de ne pas le faire remarquer. Albert l’a vu. Il sourit.' },
      ],
      fx: { relation: 10 },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'La séance se termine. Albert a posé le sachet de brioche sur l’accoudoir. Il ne le serre plus.' },
        { s: 'albert', m: 'neutre', t: 'Bon. Et alors, pour le pigeon. Qu’est-ce que je fais ?' },
      ],
      choices: [
        { t: 'Gardez-le. Et dimanche, racontez-le à vos enfants. Le pigeon, et Odette.', tag: 'ecoute', next: 'fin_garder' },
        { t: 'Revenez me voir la semaine prochaine. Apportez une photo d’Odette.', tag: 'empathie', next: 'fin_revenir' },
        { t: 'Posez les pics. Il faut tourner la page.', tag: 'conseil', fx: { bienEtre: -15 }, next: 'fin_pics' },
        { t: 'Demandez-lui directement. Au pigeon.', tag: 'absurde', if: { flag: 'rire' }, next: 'fin_odette' },
      ],
    },
    fin_garder: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'comprehension', min: 55 }, { gauge: 'relation', min: 50 }] }, next: 'garder_ok' }],
      else: 'garder_bof',
    },
    garder_ok: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'pensif', t: 'Le raconter aux enfants. Qu’ils sachent que je donne de la brioche de chez Mercier à un pigeon qui ressemble à leur mère.' },
        { s: 'albert', m: 'rire', t: 'Ils vont croire que je perds la tête. Et puis ils vont rire. Odette, elle, aurait ri.' },
        { s: 'albert', m: 'content', t: 'Merci, madame. Je vais ouvrir tous les volets. Pas seulement ceux du salon.' },
      ],
      ending: 'voyageur',
    },
    garder_bof: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'pensif', t: 'Le garder. Oui. Ça, je peux.' },
        { s: 'albert', m: 'gene', t: 'Pour les enfants… on verra. Dimanche, ils appelleront. Je dirai « ça va ». Peut-être que je dirai aussi « il y a un pigeon ». C’est déjà ça.' },
      ],
      ending: 'progres',
    },
    fin_revenir: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'surpris', t: 'Revenir ? Pour… parler d’elle ?' },
        { s: 'albert', m: 'pensif', t: 'J’ai une photo d’elle à Vichy, en 1971. Elle donne à manger à un pigeon. Elle a un chapeau ridicule.' },
        { s: 'albert', m: 'content', t: 'Mardi ? Même heure ? Je serai là à 13 h 40. Pour être à l’heure.' },
      ],
      ending: 'progres',
    },
    fin_pics: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Tourner la page. Oui. C’est ce que tout le monde dit.' },
        { s: 'albert', m: 'triste', t: 'Bien, madame. Merci pour votre temps.' },
        { s: 'narr', t: 'Il sort. Le sachet de brioche, cette fois, est reparti avec lui.' },
      ],
      ending: 'deratiseur',
    },
    fin_odette: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'rire', t: 'Demander au pigeon. « Odette, c’est toi ? »' },
        { s: 'albert', m: 'rire', t: 'Et s’il répond « rrrou », ça veut dire oui ou non ?' },
        { s: 'albert', m: 'content', t: 'Vous savez quoi ? Je vais lui demander. Et je vais lui raconter ma journée, aussi. Comme avant. Il est bien le seul à qui je peux tout dire sans qu’il dise « courage ».' },
      ],
      ending: 'odette',
    },
  },
  endings: {
    voyageur: {
      title: 'Pigeon voyageur',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le dimanche suivant, quand sa fille a appelé, Albert n’a pas dit « ça va ». Il a dit : « J’ai un pigeon. Il ne mange que la brioche de chez Mercier. Comme ta mère. »',
        'Il y a eu un long silence au téléphone. Puis sa fille a ri. Puis elle a pleuré. Puis ils ont parlé d’Odette pendant deux heures. Pour la première fois depuis juin.',
        'Elle est venue le week-end d’après, avec les petits-enfants. Ils ont nourri le pigeon ensemble. Albert leur a expliqué que les pigeons ont du goût. Et que leur grand-mère avait raison sur à peu près tout.',
      ],
      diagnosis: 'Deuil figé, déplacé sur un objet transitionnel à plumes. Le pigeon n’était pas le problème : c’était le passage. Pronostic : bon. Le pigeon, lui, a pris du poids.',
      invoice: 'Réglé en espèces, billets parfaitement repassés. Avec un sachet de brioche de chez Mercier, « pour votre goûter, coupé normalement ».',
      reward: { icon: '🕊️', name: 'La plume à tache blanche', desc: 'Trouvée sur le balcon d’Albert, envoyée dans une enveloppe. « Il en perd. Il en a de trop. »' },
    },
    progres: {
      title: 'Les volets du salon',
      kind: 'progres',
      stars: 2,
      text: [
        'Albert est revenu le mardi suivant, à 13 h 40, avec une photo d’Odette à Vichy en 1971. Elle a effectivement un chapeau ridicule. Et un sourire immense.',
        'Il a parlé d’elle. Un peu. Beaucoup de silences. Il a dit que c’était « la première fois qu’il disait son prénom à voix haute depuis l’enterrement ».',
        'Les volets du salon sont ouverts. Ceux de la chambre, pas encore. Le pigeon, lui, s’en fiche : il ne vient que côté salon.',
      ],
      diagnosis: 'Alliance établie, deuil enfin nommé. Le travail commence. Le pigeon reste en poste, en tant que co-thérapeute non rémunéré.',
      invoice: 'Réglé par chèque, écrit avec un stylo plume. Le « Odette » au dos a été barré, puis réécrit.',
      reward: { icon: '🖼️', name: 'Odette à Vichy, 1971', desc: 'Une photocopie de la photo, offerte « pour la salle d’attente ». Le chapeau est effectivement ridicule.' },
    },
    odette: {
      title: '« Odette, c’est toi ? »',
      kind: 'inattendu',
      stars: 2,
      text: [
        'Albert a demandé au pigeon s’il était Odette. Le pigeon a répondu « rrrou ». Albert a décidé que ça voulait dire « évidemment, imbécile ».',
        'Depuis, il lui raconte sa journée tous les matins. Les voisins le trouvent un peu bizarre. Il s’en moque : il a retrouvé quelqu’un à qui râler.',
        'Ses enfants, informés, ont d’abord paniqué. Puis ils ont rencontré le pigeon. Le plus jeune lui a demandé « Mamie, c’est toi ? ». Le pigeon a mangé la brioche. Tout le monde a trouvé ça très convaincant.',
      ],
      diagnosis: 'Intervention humoristique audacieuse sur une croyance magique. Le rire a fait plus que trois mois d’entretiens. Ne pas tenter avec n’importe qui. Vous avez eu de la chance, et de l’intuition.',
      invoice: 'Réglé. Albert a ajouté une carte : « Odette vous salue. Rrrou. »',
      reward: { icon: '🥐', name: 'La brioche de chez Mercier', desc: 'Une brioche tressée, emballée avec soin. Avec un post-it : « Pas pour les pigeons. Enfin, si vous voulez. »' },
    },
    deratiseur: {
      title: 'L’intervention annulée',
      kind: 'rate',
      stars: 0,
      text: [
        'Albert a appelé la société de dépigeonnage. Rendez-vous fut pris pour le jeudi suivant.',
        'Le mercredi soir, il a rappelé pour annuler. Il n’a pas dit pourquoi. Le jeudi matin, il a ouvert les volets du salon, à 8 h 10, comme un omnibus.',
        'Vous ne l’avez jamais revu. Mais de temps en temps, quand vous passez devant chez Mercier, rue de la République, vous croisez un vieux monsieur en costume qui achète une seule brioche.',
      ],
      diagnosis: 'Demande prise au pied de la lettre. Le patient était venu avec une porte entrouverte ; vous lui avez vendu une serrure. Ça arrive. Ça arrive même aux meilleures.',
      invoice: 'Réglé, au centime près, avec une politesse qui fait mal.',
      reward: { icon: '📇', name: 'La carte du dépigeonneur', desc: 'Albert vous l’a renvoyée par la poste, sans un mot. Vous l’avez gardée, pour vous en souvenir.' },
    },
    ferme: {
      title: 'Le passage à niveau',
      kind: 'gene',
      stars: 0,
      text: [
        'Albert est parti au bout de dix minutes. Vous aviez raison sur le fond, et c’est bien ça le problème : vous aviez raison trop tôt.',
        'Il a dit à son médecin traitant que « la dame était très compétente, mais pressée ». Son médecin vous a appelée pour vous le répéter, avec tact.',
        'Le pigeon, lui, est toujours là. Il fait le travail en attendant. Lui, il n’est pas pressé.',
      ],
      diagnosis: 'Interprétation juste, timing désastreux. Ce n’est pas parce qu’on voit le train arriver qu’il faut sauter sur les rails.',
      invoice: 'Réglé intégralement, bien qu’il ne soit resté que dix minutes. Par principe.',
      reward: { icon: '🚧', name: 'La barrière du passage à niveau', desc: 'Un petit panneau « Attention, un train peut en cacher un autre ». À méditer.' },
    },
  },
}
