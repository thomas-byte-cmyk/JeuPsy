import type { Patient } from '../../engine/types'

/**
 * YANN — Le jaloux professionnel
 * Ce qu'il dit : sa compagne Léa a changé le code de son téléphone. Il a « engagé un détective ».
 * Le détective, c'est son oncle Gilbert, gendarme retraité, qui la suit en Twingo jaune.
 * Ce qui se passe vraiment : Léa prépare la surprise de ses 40 ans (d'où le code). Mais le vrai sujet,
 * c'est que Yann a été trompé par son ex, il y a six ans, et n'a jamais rien dit de cette blessure.
 * Il surveille pour ne plus jamais être pris par surprise.
 *
 * Point clinique important : la surveillance est un comportement de contrôle, pas une preuve d'amour.
 * Il faut ne PAS valider l'enquête (ni la trouver mignonne), ne PAS l'humilier, et l'aider à voir
 * que le problème est sa peur, pas le téléphone de Léa.
 */
export const yann: Patient = {
  id: 'yann',
  name: 'Yann Pelletier',
  age: '39 ans (40 dans neuf jours)',
  job: 'Agent immobilier',
  archetype: 'Le jaloux professionnel',
  motif: '« Sa compagne a changé le code de son téléphone. Il a engagé un détective. Le détective, c’est son oncle. » (L’oncle attend dans la salle d’attente. Avec des jumelles.)',
  difficulty: 2,
  file: [
    'En couple avec Léa depuis cinq ans. « Tout allait bien jusqu’au code. »',
    'Le « détective » est son oncle Gilbert, 71 ans, gendarme retraité. Il travaille « au tarif famille » : un gratin dauphinois par semaine.',
    'A apporté un dossier de preuves. Il contient une photo floue d’une Twingo jaune et un ticket de caisse de chez Mercier.',
  ],
  characters: {
    yann: {
      name: 'Yann',
      color: '#B23A48',
      look: {
        skin: '#E2B48F',
        hair: '#1F1A17',
        hairStyle: 'court',
        outfit: '#3D5A80',
        outfit2: '#E0FBFC',
        facial: 'bouc',
        accessories: ['cravate'],
        build: 'large',
      },
    },
  },
  decor: { time: 'soir', accent: '#B23A48', seat: 'fauteuil', props: ['pluie'] },
  startGauges: { confiance: 25, bienEtre: 25, relation: 25 },
  clues: {
    code: 'Léa a changé le code de son téléphone il y a trois semaines. Elle le cache quand il arrive.',
    gilbert: 'L’oncle Gilbert la suit en Twingo jaune. « Discrètement. » La Twingo est jaune.',
    ex: 'Il y a six ans, son ex, Cindy, l’a trompé avec son meilleur ami. Il ne l’a dit à personne.',
    controle: 'Surveiller, pour lui, c’est ne plus jamais être pris par surprise.',
    anniversaire: 'Il a 40 ans dans neuf jours. Le ticket de chez Mercier : un acompte pour une pièce montée.',
  },
  retour: {
    '*': [
      { s: 'narr', t: 'Yann est de retour. Il jette un œil par la fenêtre avant de s’asseoir. Pas de Twingo jaune en vue. Il a l’air à la fois soulagé et inquiet de ce soulagement.' },
    ],
    confiance: [
      { s: 'narr', t: 'Yann est de retour. Il porte un pull avec écrit « 40 ans, toujours jeune ». Il dit que c’est la surprise de Léa, et qu’il a fait semblant d’être surpris. Mais qu’il l’était un peu quand même.' },
    ],
    gilbert: [
      { s: 'narr', t: 'Yann est de retour. Seul, cette fois. L’oncle Gilbert a été « remercié » et s’est reconverti : il fait des gratins pour l’association du quartier. Il est plus heureux comme ça.' },
    ],
    surprise: [
      { s: 'narr', t: 'Yann est de retour. Il a découvert la surprise par hasard, et il a fait semblant de ne pas savoir. Il trouve ça « très dur ». Il dit que c’est le premier secret qu’il garde pour quelqu’un d’autre.' },
    ],
    enquete: [
      { s: 'narr', t: 'Yann est de retour. Il a un œil au beurre noir, un dossier de preuves deux fois plus épais, et Gilbert a investi dans une deuxième paire de jumelles.' },
    ],
    porte: [
      { s: 'narr', t: 'Yann est de retour. Il s’assoit sans un mot et regarde ses mains. Il n’a pas apporté de dossier. Il dit juste : « Elle est chez sa sœur. Je crois que j’ai besoin de vraiment parler. »' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un grand gaillard en costume entre en jetant un œil derrière lui, comme s’il était suivi. Ironique, compte tenu du motif. Il pose un épais dossier sur la table basse.' },
        { s: 'yann', m: 'colere', t: 'Bonjour. Je vais être direct : ma compagne me cache quelque chose. J’ai des preuves. Je voudrais un avis professionnel sur la façon de la confronter.' },
        { s: 'yann', m: 'neutre', t: 'Elle a changé le code de son téléphone il y a trois semaines. Elle le retourne quand j’arrive. Elle sort « faire des courses » et revient sans courses. Mon oncle la suit. Il est très discret.' },
        { s: 'narr', t: 'Par la fenêtre, de l’autre côté de la rue, une Twingo jaune citron est garée en double file. Un monsieur âgé, à l’intérieur, vous fait un petit signe avec des jumelles.' },
      ],
      fx: { clues: ['code', 'gilbert'] },
      choices: [
        { t: 'Votre oncle la suit ? Qu’est-ce que ça vous fait, de la faire suivre ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'suivre' },
        { t: 'Montrez-moi ces preuves.', tag: 'curiosite', fx: { comprehension: 5, set: ['dossier'] }, next: 'preuves' },
        { t: 'Vous avez l’air d’avoir très peur, Yann.', tag: 'empathie', fx: { relation: 10, confiance: 5 }, next: 'peur' },
        { t: 'Faire suivre sa compagne, c’est du contrôle. Et c’est grave.', tag: 'jugement', fx: { confiance: -15, comprehension: 5, set: ['recadre'] }, next: 'recadre' },
      ],
    },

    // ───────── DISCUSSION ─────────
    preuves: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Il ouvre le dossier. Pièce n° 1 : une photo floue d’une Twingo jaune (« le véhicule de surveillance »). Pièce n° 2 : un ticket de caisse de la boulangerie Mercier, rue de la République. Pièce n° 3 : un post-it « J-9 » trouvé dans la poche de Léa.' },
        { s: 'yann', m: 'colere', t: 'J-9. Vous comprenez ? Un compte à rebours. Elle prépare quelque chose. Elle va me quitter dans neuf jours. Gilbert pense même à un complice boulanger.' },
      ],
      fx: { clues: ['anniversaire'] },
      choices: [
        { t: 'Dans neuf jours… il se passe quelque chose de particulier, pour vous ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'j9' },
        { t: 'Ces preuves sont accablantes. Il faut la confronter ce soir.', tag: 'conseil', fx: { comprehension: -15, confiance: 10 }, next: 'fin_enquete' },
        { t: 'Qu’est-ce que vous ressentez quand vous regardez ce dossier ?', tag: 'empathie', fx: { relation: 10 }, next: 'peur' },
      ],
    },
    j9: {
      phase: 'discussion',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Dans neuf jours ? Rien. Enfin. J’ai quarante ans. Mais c’est pas le sujet.' },
        { s: 'narr', t: 'Il regarde le ticket de chez Mercier. « Acompte : pièce montée 30 parts. » Il le regarde longtemps. Il ne dit rien.' },
        { s: 'yann', m: 'surpris', t: '…Trente parts. On ne se sépare pas avec trente parts de pièce montée. Si ?' },
      ],
      fx: { set: ['devine'] },
      choices: [
        { t: 'Votre peur a été plus forte que les indices. Qu’est-ce qui la rend si forte ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'peur' },
        { t: 'C’est sans doute une fête surprise. Problème réglé !', tag: 'conseil', fx: { bienEtre: 10, comprehension: -5 }, next: 'fin_surprise' },
      ],
    },
    suivre: {
      phase: 'discussion',
      lines: [
        { s: 'yann', m: 'gene', t: 'Ce que ça me fait ? Ça me rassure. Gilbert m’envoie un SMS toutes les heures. « RAS. Sujet à la pharmacie. » « RAS. Sujet au rayon surgelés. »' },
        { s: 'yann', m: 'triste', t: 'Et entre deux SMS, je ne respire pas. Je fixe mon téléphone. J’ai fait visiter un T3 à un couple, hier, en regardant mon téléphone. J’ai dit « la cuisine est au sud » dans la salle de bains.' },
      ],
      choices: [
        { t: 'Ça ne vous rassure pas tant que ça, finalement.', tag: 'ecoute', fx: { comprehension: 15, relation: 5 }, next: 'peur' },
        { t: 'Et Léa, elle sait qu’elle est suivie ?', tag: 'direct', fx: { comprehension: 10, set: ['lea_sait'] }, next: 'recadre' },
      ],
    },
    recadre: {
      phase: 'discussion',
      lines: [
        { s: 'yann', m: 'colere', t: 'Du contrôle ? Non ! C’est de la… prudence. Je ne lui fais rien. Je veux juste savoir.' },
        { s: 'yann', m: 'gene', t: 'Elle ne sait pas, pour Gilbert. Enfin. Elle a dit l’autre jour : « C’est bizarre, je vois tout le temps une Twingo jaune. » J’ai dit que c’était la mode.' },
        { s: 'narr', t: 'Il dit « savoir » comme on dit « respirer ». Il y a quelque chose, sous la colère, qui n’a rien à voir avec Léa.' },
      ],
      choices: [
        { t: 'Je ne vous juge pas, Yann. Mais j’aimerais comprendre d’où vient ce besoin de savoir.', tag: 'empathie', fx: { confiance: 15, relation: 10 }, next: 'peur' },
        { t: 'Si elle découvre ça, vous la perdez. Vous le savez ?', tag: 'direct', fx: { comprehension: 10, bienEtre: -10 }, next: 'peur' },
        { t: 'Vous êtes un homme toxique, voilà tout.', tag: 'jugement', fx: { confiance: -20 }, next: 'fin_porte' },
      ],
    },

    // ───────── EXPLORATION ─────────
    peur: {
      phase: 'exploration',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Peur… Ouais. Peut-être.' },
        { s: 'narr', t: 'Il referme le dossier. Il le pose sur ses genoux, comme un bouclier. La pluie s’est mise à tomber. De l’autre côté de la rue, la Twingo allume ses essuie-glaces.' },
        { s: 'yann', m: 'triste', t: 'La dernière fois que je n’ai rien vu venir, je l’ai payé cher.' },
      ],
      choices: [
        { t: 'La dernière fois ?', tag: 'curiosite', fx: { comprehension: 10, relation: 10 }, next: 'cindy' },
        { t: '(Silence.)', tag: 'silence', fx: { relation: 15, bienEtre: 5 }, next: 'cindy' },
      ],
    },
    cindy: {
      phase: 'exploration',
      lines: [
        { s: 'yann', m: 'triste', t: 'Cindy. Mon ex. On était ensemble depuis huit ans. On allait se marier. Elle me trompait depuis deux ans. Avec Fred. Mon meilleur ami. Mon témoin.' },
        { s: 'yann', m: 'colere', t: 'Tout le monde savait. Sauf moi. J’ai appris ça par un SMS envoyé par erreur. Sur MON téléphone. Elle s’était trompée de conversation.' },
        { s: 'yann', m: 'larmes', t: 'Je ne l’ai jamais dit à personne. Pas à Léa. Pas à ma mère. J’ai juste… décidé que ça ne m’arriverait plus jamais. Que je verrais tout venir.' },
      ],
      fx: { clues: ['ex'] },
      choices: [
        { t: 'Depuis six ans, vous surveillez pour ne plus jamais être cet homme qui n’a rien vu.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['compris'] }, next: 'controle' },
        { t: 'Ça a dû être une trahison terrible. Double, même.', tag: 'empathie', fx: { relation: 15, bienEtre: 10, set: ['blessure'] }, next: 'controle' },
        { t: 'Léa n’est pas Cindy, enfin !', tag: 'conseil', fx: { confiance: -5, comprehension: 5 }, next: 'controle' },
      ],
    },
    controle: {
      phase: 'exploration',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Je sais que Léa n’est pas Cindy. Dans ma tête, je le sais. Mais quand elle retourne son téléphone, c’est Cindy que je vois.' },
        { s: 'yann', m: 'gene', t: 'Et Gilbert… Gilbert, c’est pour ne pas fouiller moi-même. Comme ça, je me dis que je ne suis pas ce genre de type. Mais je le suis un peu, hein ? Je la fais suivre en Twingo jaune.' },
      ],
      fx: { clues: ['controle'] },
      choices: [
        { t: 'Vous la surveillez pour vous protéger. Mais c’est sa liberté que vous surveillez. Et ça, ça peut abîmer votre couple bien plus qu’un code.', tag: 'direct', fx: { comprehension: 15, confiance: 5, set: ['limite'] }, next: 'conclusion' },
        { t: 'Vous êtes déjà en train de le voir. C’est le début de quelque chose.', tag: 'empathie', fx: { relation: 10, bienEtre: 10 }, next: 'conclusion' },
      ],
    },
    conclusion: {
      phase: 'conclusion',
      lines: [
        { s: 'narr', t: 'Dehors, la Twingo klaxonne deux petits coups. Le téléphone de Yann vibre : « RAS. Sujet chez Mercier. Encore. Suspect. »' },
        { s: 'yann', m: 'pensif', t: 'Bon. Qu’est-ce que je fais, maintenant ? Avec Gilbert, avec Léa, avec… tout ça ?' },
      ],
      choices: [
        { t: 'Rappelez Gilbert. Arrêtez la surveillance aujourd’hui. Et parlez de Cindy à Léa : de votre peur, pas de son téléphone.', tag: 'direct', next: 'fin_confiance_branche' },
        { t: 'Commencez par libérer Gilbert. On travaillera le reste ensemble, séance par séance.', tag: 'ecoute', next: 'fin_gilbert_branche' },
        { t: 'Demandez-lui son code. Si elle n’a rien à cacher, elle vous le donnera.', tag: 'conseil', fx: { comprehension: -15 }, next: 'fin_enquete' },
      ],
    },
    fin_confiance_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ any: [{ flag: 'compris' }, { flag: 'blessure' }] }, { flag: 'limite' }, { gauge: 'relation', min: 40 }] }, next: 'fin_confiance' }],
      else: 'fin_gilbert',
    },
    fin_gilbert_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { gauge: 'confiance', min: 25 }, next: 'fin_gilbert' }],
      else: 'fin_surprise',
    },
    fin_confiance: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Arrêter. Aujourd’hui. Et lui parler de Cindy… Je ne l’ai jamais dit à voix haute, à part ici.' },
        { s: 'narr', t: 'Il prend son téléphone et tape un SMS. Vous le voyez l’envoyer. De l’autre côté de la rue, la Twingo démarre, fait un petit appel de phares, et s’en va.' },
        { s: 'yann', m: 'larmes', t: '« Mission terminée, tonton. Merci. Je t’explique dimanche. » …Ça fait bizarre. Ça fait léger.' },
      ],
      ending: 'confiance',
    },
    fin_gilbert: {
      phase: 'conclusion',
      lines: [
        { s: 'yann', m: 'neutre', t: 'D’accord. Je libère Gilbert. Il va être déçu, il venait de s’acheter un gilet de camouflage.' },
        { s: 'yann', m: 'pensif', t: 'Pour Léa… je ne suis pas prêt. Pas encore. Mais je reviens la semaine prochaine. Promis.' },
      ],
      ending: 'gilbert',
    },
    fin_surprise: {
      phase: 'conclusion',
      lines: [
        { s: 'yann', m: 'surpris', t: 'Une fête surprise… Une pièce montée de trente parts… Le compte à rebours… Mais oui ! C’est mon anniversaire !' },
        { s: 'yann', m: 'rire', t: 'Je suis un idiot ! Bon, il faut que je prévienne Gilbert. Et que je fasse semblant d’être surpris. Je suis nul pour faire semblant.' },
        { s: 'narr', t: 'Il repart soulagé. Vous restez un peu inquiète : le code est réglé. La peur, elle, n’a pas été invitée à la fête.' },
      ],
      ending: 'surprise',
    },
    fin_enquete: {
      phase: 'conclusion',
      scene: 'shake',
      lines: [
        { s: 'yann', m: 'colere', t: 'Vous avez raison. Je vais la confronter. Ce soir. Avec le dossier. Gilbert viendra comme témoin.' },
        { s: 'narr', t: 'Il sort à grands pas. Par la fenêtre, vous le voyez monter dans la Twingo jaune. Gilbert lui tend les jumelles. Vous avez un très mauvais pressentiment.' },
      ],
      ending: 'enquete',
    },
    fin_porte: {
      phase: 'conclusion',
      lines: [
        { s: 'yann', m: 'colere', t: 'Toxique. D’accord. Merci. C’est bien ce que je pensais : même vous, vous ne pouvez rien pour moi.' },
        { s: 'narr', t: 'Il reprend son dossier et claque la porte. La Twingo démarre en trombe, ce qui, pour une Twingo de 2004, reste modeste.' },
      ],
      ending: 'porte',
    },
  },
  endings: {
    confiance: {
      title: 'Mission terminée, tonton',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le soir même, Yann a dit à Léa : « Il faut que je te parle de Cindy. Et de Gilbert. Et d’une Twingo. » Il a tout raconté. La trahison, la peur, la surveillance. Léa a été très en colère pour la Twingo. Puis très triste pour Cindy.',
        'Elle lui a dit qu’elle avait besoin de temps pour digérer la filature. Il l’a respecté. Ils ont décidé de venir ensemble, en consultation de couple, au tarif de 100 €. Yann a demandé s’il y avait un tarif famille. Non.',
        'Neuf jours plus tard, la fête a eu lieu. Pièce montée, trente parts. Gilbert était invité. Il est venu sans ses jumelles. Il a apporté un gratin.',
      ],
      diagnosis: 'Jalousie et comportements de contrôle issus d’une trahison passée jamais élaborée. Surveillance arrêtée, blessure enfin nommée. Le travail continue, à deux, avec une limite claire : on ne surveille pas quelqu’un qu’on aime.',
      invoice: '60 €. Plus une part de pièce montée, apportée par Gilbert, « pour la docteure ».',
      reward: { icon: '🔭', name: 'Les jumelles de Gilbert', desc: 'Il vous les a offertes. « Je n’en ai plus besoin. » Elles servent désormais à regarder les oiseaux. Uniquement les oiseaux.' },
    },
    gilbert: {
      title: 'Le gilet de camouflage',
      kind: 'progres',
      stars: 2,
      text: [
        'Yann a remercié Gilbert. Gilbert a été un peu vexé, puis soulagé : il commençait à avoir mal au dos dans la Twingo.',
        'Yann n’a pas encore parlé de Cindy à Léa. Mais il ne la fait plus suivre, et quand elle retourne son téléphone, il respire trois fois et il ne demande rien. Il revient chaque semaine.',
        'La fête surprise a eu lieu. Il a vraiment été surpris. Il en a pleuré. Léa n’a pas compris pourquoi il pleurait autant pour une pièce montée.',
      ],
      diagnosis: 'Le comportement de contrôle est arrêté, c’est l’essentiel. La blessure d’origine reste à travailler, à son rythme.',
      invoice: '60 €. Réglés en espèces, un peu froissés, sortis d’une poche de gilet de camouflage.',
      reward: { icon: '🦺', name: 'Le gilet de camouflage', desc: 'Gilbert n’en a plus besoin. Il est taille XXL et sent le gratin.' },
    },
    surprise: {
      title: 'Joyeux anniversaire, quand même',
      kind: 'inattendu',
      stars: 1,
      text: [
        'Yann a compris que c’était sa fête surprise. Il a rappelé Gilbert. Il a fait semblant d’être surpris le jour J. Très mal. Léa a fait semblant de le croire. Très bien.',
        'Tout est rentré dans l’ordre. Jusqu’au jour où Léa a reçu un appel d’un numéro inconnu et est sortie sur le balcon pour répondre. Yann a appelé Gilbert. Gilbert a ressorti la Twingo.',
        'Le code était un faux problème. La peur, elle, est toujours là, en double file.',
      ],
      diagnosis: 'Résolution de l’élément déclencheur sans travail sur le schéma. Le soulagement est réel, mais il cache le symptôme jusqu’à la prochaine fois.',
      invoice: '60 €. Plus une part de pièce montée, un peu écrasée, « pour vous remercier d’avoir deviné ».',
      reward: { icon: '🎂', name: 'La part de pièce montée', desc: 'Un chou. Un seul. Avec du caramel. Mercier, rue de la République.' },
    },
    enquete: {
      title: 'L’affaire de la pièce montée',
      kind: 'rate',
      stars: 0,
      text: [
        'Yann a confronté Léa le soir même, dossier en main, Gilbert sur le palier comme témoin. Léa a ouvert le dossier, vu la photo de la Twingo, compris qu’elle était suivie depuis trois semaines, et elle a pâli.',
        'Puis elle a ouvert son téléphone, avec le nouveau code, et lui a montré : le groupe WhatsApp « Les 40 ans de Yann (CHUT) », la liste des invités, le devis de la pièce montée. Elle n’a rien dit. Elle est partie chez sa sœur.',
        'Gilbert a dit : « Bon. Je crois qu’on s’est bien plantés, mon grand. » C’était la conclusion la plus juste de toute l’enquête.',
      ],
      diagnosis: 'Validation de la surveillance au lieu d’en comprendre la source. Le contrôle a abîmé la confiance plus sûrement que n’importe quel code.',
      invoice: '60 €. Payés par Gilbert, « pour solde de tout compte ».',
      reward: { icon: '📁', name: 'Le dossier de preuves', desc: 'Pièce n° 1 : une Twingo. Pièce n° 2 : un ticket Mercier. Pièce n° 3 : un post-it « J-9 ». Conclusion : un anniversaire gâché.' },
    },
    porte: {
      title: 'La porte qui claque',
      kind: 'gene',
      stars: 0,
      text: [
        'Yann est reparti avec l’étiquette « toxique » collée sur le front, et la certitude que personne ne pouvait l’aider.',
        'Il n’a pas arrêté la surveillance. Il l’a juste cachée mieux. Gilbert a changé de voiture : une Clio. Blanche, cette fois. Il a fait un effort.',
        'Le comportement était inacceptable, vous aviez raison sur le fond. Mais un mot qui humilie ferme une porte qu’une question aurait pu ouvrir.',
      ],
      diagnosis: 'Recadrage juste sur le fond, mais posé comme une étiquette, avant toute alliance. Il fallait nommer le comportement sans réduire la personne au comportement.',
      invoice: '60 €. Virement avec, pour objet : « Pour rien. »',
      reward: { icon: '🚗', name: 'La Twingo jaune (miniature)', desc: 'Une petite voiture jaune, trouvée devant le cabinet. Elle ne bouge plus. Mais elle surveille.' },
    },
  },
}
