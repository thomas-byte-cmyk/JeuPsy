import type { Patient } from '../../engine/types'

/**
 * AURÉLIE — La maman épuisée
 * Ce qu'elle dit : elle culpabilise d'avoir passé 4 minutes seule dans sa voiture, moteur coupé, avant de rentrer.
 * Ce qui se passe vraiment : trois enfants (7 ans, 4 ans, 18 mois), un compagnon gentil mais « qui aide »
 * (donc qui ne porte pas la charge mentale), un travail à mi-temps. Elle s'est oubliée. Les 4 minutes
 * dans la voiture sont le seul moment où personne ne l'appelle « maman ». Elle a honte de les aimer.
 *
 * Il faut ne PAS la culpabiliser davantage, ne PAS lui donner une liste de conseils de plus (elle en a
 * déjà quinze), et l'aider à voir que ce besoin est légitime, et à le dire à son compagnon.
 * Elle est pressée : chaque choix trop long lui coûte (patience de la psy… et la sienne).
 */
export const aurelie: Patient = {
  id: 'aurelie',
  name: 'Aurélie Chassagne',
  age: '36 ans',
  job: 'Assistante comptable (mi-temps) et maman de trois enfants',
  archetype: 'La maman épuisée',
  motif: '« Culpabilise d’avoir passé 4 minutes seule dans sa voiture, moteur coupé. » (Rendez-vous déplacé trois fois : « gastro », « gastro du deuxième », « gastro de moi ».)',
  difficulty: 1,
  file: [
    'Trois enfants : Léna (7 ans), Noé (4 ans), Jules (18 mois).',
    'Vit avec Mathieu, « très gentil, il aide beaucoup ».',
    'Est arrivée en courant, avec une tache de compote sur l’épaule et un dinosaure en plastique dans la poche.',
  ],
  characters: {
    aurelie: {
      name: 'Aurélie',
      color: '#C0607A',
      look: {
        skin: '#F0CDB0',
        hair: '#8B5A3C',
        hairStyle: 'chignon',
        outfit: '#8FB8C9',
        outfit2: '#F2EBDD',
        accessories: ['boucles-oreilles'],
        build: 'moyen',
      },
    },
  },
  decor: { time: 'aprem', accent: '#E29578', seat: 'fauteuil', props: ['chronometre'] },
  startGauges: { confiance: 35, bienEtre: 20, relation: 30 },
  clues: {
    voiture: 'Les 4 minutes dans la voiture sont le seul moment où personne ne l’appelle « maman ».',
    aide: 'Mathieu « aide » : il fait ce qu’on lui demande. C’est elle qui doit penser à tout demander.',
    liste: 'Elle a une liste de choses à faire dans la tête en permanence. Même la nuit.',
    oubli: 'Elle ne se souvient plus de la dernière chose qu’elle a faite pour elle seule.',
    honte: 'Elle a honte d’avoir aimé ces 4 minutes plus que le reste de la journée.',
  },
  retour: {
    '*': [
      { s: 'narr', t: 'Aurélie est de retour. Elle a une nouvelle tache sur l’épaule, de la purée de carottes cette fois. Elle s’assoit et ferme les yeux trois secondes, comme dans la voiture.' },
    ],
    pause: [
      { s: 'narr', t: 'Aurélie est de retour. Elle a l’air reposée. Elle vous annonce, en chuchotant comme un secret d’État, qu’elle est allée au cinéma. Seule. Elle a dormi pendant la moitié du film. C’était merveilleux.' },
    ],
    liste: [
      { s: 'narr', t: 'Aurélie est de retour. Mathieu l’attend dans la salle d’attente, avec les trois enfants et une liste. Une liste qu’il a écrite lui-même. Elle a l’air presque émue.' },
    ],
    planning: [
      { s: 'narr', t: 'Aurélie est de retour, en courant. Elle a mis en place les quinze conseils. Elle a désormais quinze choses de plus à faire. Elle vous le dit sans reproche, ce qui est pire.' },
    ],
    voiture: [
      { s: 'narr', t: 'Aurélie est de retour. Elle vous dit qu’elle est passée à 12 minutes dans la voiture. Avec un livre. Le voisin pense qu’elle a des problèmes de démarreur.' },
    ],
    fuite: [
      { s: 'narr', t: 'Aurélie est de retour. Elle s’excuse encore pour la dernière fois. Elle s’excuse d’ailleurs de s’excuser. Elle a apporté des cookies, faits à minuit.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Une jeune femme entre en coup de vent, s’excuse trois fois en deux pas, et s’assoit en gardant son sac sur les genoux, prête à repartir.' },
        { s: 'aurelie', m: 'gene', t: 'Pardon. Pardon. Je suis un peu… Bref. J’ai une heure, enfin cinquante minutes, la nounou part à 17 h 15. Je vais faire vite.' },
        { s: 'aurelie', m: 'triste', t: 'Alors voilà. Mardi, en rentrant du travail, je me suis garée devant la maison. Et je ne suis pas sortie de la voiture. Pendant quatre minutes. Moteur coupé. Je n’ai rien fait. J’ai juste… regardé le volant.' },
        { s: 'aurelie', m: 'larmes', t: 'Et je culpabilise tellement. Les enfants étaient à l’intérieur. Avec leur père, hein, ils ne risquaient rien. Mais quelle mère reste dans sa voiture ?' },
      ],
      choices: [
        { t: 'Qu’est-ce qui s’est passé dans ces quatre minutes ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'quatre_minutes' },
        { t: 'Quatre minutes ? Franchement, ce n’est rien.', tag: 'jugement', fx: { confiance: -5, bienEtre: -5 }, next: 'cest_rien' },
        { t: 'Vous avez couru jusqu’ici. Et vous êtes déjà prête à repartir. Vous pouvez poser votre sac.', tag: 'empathie', fx: { relation: 10, bienEtre: 10, set: ['sac'] }, next: 'sac' },
        { t: 'Il faudrait mieux vous organiser. Avez-vous essayé un planning familial partagé ?', tag: 'conseil', fx: { confiance: -10, patience: -3 }, next: 'organisation' },
      ],
    },

    // ───────── DISCUSSION ─────────
    sac: {
      phase: 'discussion',
      lines: [
        { s: 'aurelie', m: 'surpris', t: 'Mon sac ? Ah. Oui. C’est vrai.' },
        { s: 'narr', t: 'Elle pose le sac par terre. Un dinosaure en plastique tombe de sa poche. Elle le ramasse, le regarde, et rit nerveusement.' },
        { s: 'aurelie', m: 'rire', t: 'C’est Noé. Il m’en met partout. J’en ai trouvé un dans le congélateur, la semaine dernière. Il dit qu’il « hiberne ».' },
      ],
      choices: [
        { t: 'Et ces quatre minutes dans la voiture, vous hiberniez un peu, vous aussi ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'quatre_minutes' },
        { t: 'Vous riez. C’est la première fois depuis que vous êtes entrée.', tag: 'ecoute', fx: { relation: 10, bienEtre: 5 }, next: 'quatre_minutes' },
      ],
    },
    cest_rien: {
      phase: 'discussion',
      lines: [
        { s: 'aurelie', m: 'gene', t: 'Ah. Oui. Vous avez raison. Je suis ridicule. Je vous fais perdre votre temps.' },
        { s: 'narr', t: 'Elle reprend son sac. Elle regarde la porte. On sent qu’elle va s’excuser et partir, comme elle part de partout : avant que quelqu’un ait besoin d’elle ailleurs.' },
      ],
      choices: [
        { t: 'Attendez. Je me suis mal exprimée : ce n’est pas rien pour vous, et c’est ça qui compte.', tag: 'empathie', fx: { confiance: 10, relation: 5 }, next: 'quatre_minutes' },
        { t: 'Vous ne me faites pas perdre mon temps. Il reste quarante-cinq minutes, et elles sont à vous.', tag: 'empathie', fx: { confiance: 5, bienEtre: 10, set: ['temps_a_vous'] }, next: 'quatre_minutes' },
        { t: 'Si vous pensez que c’est ridicule, on peut s’arrêter là.', tag: 'jugement', fx: { confiance: -20 }, next: 'fin_fuite' },
      ],
    },
    organisation: {
      phase: 'discussion',
      lines: [
        { s: 'aurelie', m: 'neutre', t: 'J’ai un planning partagé. Une appli. Trois couleurs. Un tableau magnétique sur le frigo. Un groupe WhatsApp « Logistique Chassagne ». Et un carnet de secours dans la boîte à gants.' },
        { s: 'aurelie', m: 'triste', t: 'Le problème, c’est que je suis la seule à les regarder. Le planning partagé, il est partagé… avec moi.' },
      ],
      fx: { clues: ['liste'] },
      choices: [
        { t: 'Vous êtes la seule à les regarder. Racontez-moi ça.', tag: 'curiosite', fx: { comprehension: 15, confiance: 10 }, next: 'mathieu' },
        { t: 'Alors il faut un quatrième outil, plus simple. Je connais une très bonne appli.', tag: 'conseil', fx: { confiance: -10, bienEtre: -10 }, next: 'fin_planning' },
      ],
    },
    quatre_minutes: {
      phase: 'discussion',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Dans ces quatre minutes… il n’y avait personne. Personne pour dire « maman ». Personne pour avoir faim, ou mal, ou besoin d’un doudou précis, le lapin, pas l’autre lapin.' },
        { s: 'aurelie', m: 'triste', t: 'Il y avait juste le bruit du moteur qui refroidit. « Tic. Tic. » Et moi. Je ne savais même plus à quoi je pensais. C’était… le silence.' },
        { s: 'aurelie', m: 'larmes', t: 'Et le pire, c’est que c’était bien. C’était le meilleur moment de ma journée. Qu’est-ce que ça dit de moi ?' },
      ],
      fx: { clues: ['voiture', 'honte'] },
      choices: [
        { t: 'Ça dit que vous avez besoin de moments à vous. Comme tout le monde.', tag: 'empathie', fx: { relation: 10, bienEtre: 10 }, next: 'besoin' },
        { t: 'Quand avez-vous fait quelque chose rien que pour vous, la dernière fois ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'derniere_fois' },
        { t: '(Silence.)', tag: 'silence', fx: { relation: 10, patience: -2 }, next: 'silence_aurelie' },
        { t: 'Ça dit peut-être que vous n’aimez pas assez vos enfants ?', tag: 'jugement', fx: { confiance: -25, bienEtre: -15 }, next: 'fin_fuite' },
      ],
    },
    silence_aurelie: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. Aurélie attend. Puis elle remarque qu’elle attend, et que personne ne lui demande rien.' },
        { s: 'aurelie', m: 'surpris', t: 'Oh. C’est pareil, ici. Le silence. Personne qui me demande rien. Vous faites exprès ?' },
        { s: 'aurelie', m: 'rire', t: 'Bon. D’accord. Vous faites exprès.' },
      ],
      fx: { bienEtre: 10 },
      next: 'derniere_fois',
    },
    besoin: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Comme tout le monde… Mathieu, il a son foot, le jeudi. Il ne se pose pas la question. Il dit « j’ai foot », et il part. Il ne culpabilise pas. Ça ne lui traverse pas l’esprit.' },
        { s: 'aurelie', m: 'gene', t: 'Moi, si je voulais un jeudi, il faudrait que je l’organise. Que je prévoie les repas. Que je prépare les sacs. Que je laisse une liste. Au final, ce serait plus fatigant que de rester.' },
      ],
      fx: { clues: ['aide'] },
      next: 'mathieu',
    },
    derniere_fois: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'La dernière fois… Attendez. Je cherche.' },
        { s: 'narr', t: 'Elle cherche vraiment. Ses yeux montent au plafond. Elle compte sur ses doigts. Elle s’arrête à un doigt. Puis elle le replie.' },
        { s: 'aurelie', m: 'triste', t: 'Je ne sais pas. Avant Jules ? Avant Noé ? Je crois que j’ai été chez le coiffeur, une fois, mais c’était pour le mariage de ma cousine. Est-ce que ça compte ?' },
      ],
      fx: { clues: ['oubli'] },
      choices: [
        { t: 'Vous vous êtes un peu oubliée, en route.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['oubliee'] }, next: 'mathieu' },
        { t: 'Et Mathieu, il prend du temps pour lui ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'besoin' },
      ],
    },

    // ───────── EXPLORATION ─────────
    mathieu: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'neutre', t: 'Mathieu, il est très gentil. Vraiment. Il aide beaucoup. Si je lui demande d’étendre le linge, il étend le linge. Parfaitement.' },
        { s: 'aurelie', m: 'gene', t: 'Mais il faut que je lui demande. Que je pense à lui demander. Que je pense qu’il faut étendre le linge, et qu’il faut acheter de la lessive, et que Léna a piscine, et que le vaccin de Jules c’est jeudi, et que Noé ne mange plus les choses vertes depuis lundi.' },
        { s: 'aurelie', m: 'triste', t: 'J’ai une liste dans la tête. Tout le temps. Même la nuit. Même dans la voiture, en fait, juste avant les quatre minutes. Et quand je coupe le moteur… la liste se tait.' },
      ],
      fx: { clues: ['aide', 'liste'] },
      choices: [
        { t: 'Mathieu aide. Mais c’est vous qui portez la liste. Toute seule.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['charge'] }, next: 'charge' },
        { t: 'Vous en avez parlé avec lui ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'parler' },
        { t: 'Les hommes sont comme ça. Il faut les éduquer.', tag: 'jugement', fx: { confiance: -10, comprehension: -5 }, next: 'parler' },
      ],
    },
    charge: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'surpris', t: 'Toute seule. Oui. C’est ça. Je n’arrivais pas à le dire, parce qu’il « aide ». Comment on se plaint de quelqu’un qui aide ?' },
        { s: 'aurelie', m: 'pensif', t: 'Mais je ne veux pas d’aide. Je veux… qu’on soit deux à penser. Qu’une fois, une seule fois, il me dise : « Au fait, j’ai pris rendez-vous pour le vaccin. »' },
        { s: 'aurelie', m: 'larmes', t: 'Je crois que je pleurerais. Pour un rendez-vous de vaccin. C’est grave, docteure ?' },
      ],
      fx: { bienEtre: 5, relation: 5 },
      next: 'parler',
    },
    parler: {
      phase: 'conclusion',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Je ne lui en ai jamais vraiment parlé. J’ai peur d’avoir l’air de me plaindre. Et puis, quand est-ce qu’on parlerait ? Le soir, on s’endort devant une série qu’on ne regarde pas.' },
        { s: 'narr', t: 'Elle regarde l’horloge. 16 h 52. Elle commence à chercher son sac du bout du pied.' },
        { s: 'aurelie', m: 'gene', t: 'Pardon. Il me reste un peu de temps. Qu’est-ce que je fais, concrètement ? Je vous préviens, j’ai déjà essayé le yoga sur YouTube. Jules s’est assis sur ma tête.' },
      ],
      choices: [
        { t: 'Ce soir, donnez la liste à Mathieu. Pas les tâches : la liste entière. Qu’il la porte une semaine.', tag: 'direct', next: 'fin_liste_branche' },
        { t: 'Je vous prescris un rendez-vous fixe avec vous-même. Une heure par semaine, non négociable. Et c’est Mathieu qui l’organise.', tag: 'empathie', next: 'fin_pause_branche' },
        { t: 'Gardez vos quatre minutes. Elles sont à vous. Allongez-les, même.', tag: 'ecoute', next: 'fin_voiture' },
        { t: 'Voici quinze conseils pour gérer le stress parental.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_planning' },
      ],
    },
    fin_liste_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'charge' }, { gauge: 'confiance', min: 30 }] }, next: 'fin_liste' }],
      else: 'fin_voiture',
    },
    fin_pause_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'relation', min: 45 }, { any: [{ flag: 'oubliee' }, { flag: 'charge' }] }] }, next: 'fin_pause' }],
      else: 'fin_voiture',
    },
    fin_liste: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'aurelie', m: 'surpris', t: 'Toute la liste ? Même le lapin, pas l’autre lapin ?' },
        { s: 'aurelie', m: 'rire', t: 'Il va paniquer. Il va m’appeler toutes les dix minutes. Et moi… je ne répondrai pas. Pendant au moins quatre minutes.' },
        { s: 'aurelie', m: 'content', t: 'Je crois que je vais lui écrire la liste sur un très, très long rouleau de papier. Pour qu’il voie la taille.' },
      ],
      ending: 'liste',
    },
    fin_pause: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Un rendez-vous avec moi. Organisé par lui. Je n’aurais rien à prévoir ?' },
        { s: 'aurelie', m: 'larmes', t: 'Pardon, je pleure. C’est juste que personne ne m’a jamais prescrit… moi.' },
        { s: 'aurelie', m: 'content', t: 'Bon. Je vais lui dire ce soir. Avant la série. Enfin, pendant le générique.' },
      ],
      ending: 'pause',
    },
    fin_voiture: {
      phase: 'conclusion',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Garder mes quatre minutes. Sans culpabiliser. D’accord. Je peux essayer ça.' },
        { s: 'aurelie', m: 'rire', t: 'Je vais peut-être même mettre de la musique. Pas Pinpin le pingouin. De la vraie musique. Pour adultes. Enfin… pas pour adultes adultes. Vous voyez.' },
      ],
      ending: 'voiture',
    },
    fin_planning: {
      phase: 'conclusion',
      lines: [
        { s: 'aurelie', m: 'neutre', t: 'Quinze conseils. Très bien. Je vais les ajouter à… la liste.' },
        { s: 'narr', t: 'Elle prend une photo de la feuille, la range dans le dossier « Choses à faire », entre « vaccin Jules » et « racheter lapin (pas l’autre) ». Elle part en courant. Il est 17 h 02.' },
      ],
      ending: 'planning',
    },
    fin_fuite: {
      phase: 'conclusion',
      scene: 'dim',
      lines: [
        { s: 'aurelie', m: 'triste', t: 'Oui. Vous avez raison. Je… je vais y aller. La nounou part bientôt. Merci quand même.' },
        { s: 'narr', t: 'Elle reprend son sac et sort, en s’excusant auprès du portemanteau. Le dinosaure est resté sur le tapis. Il a l’air de vous juger.' },
      ],
      ending: 'fuite',
    },
  },
  endings: {
    liste: {
      title: 'La passation de pouvoir',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le soir même, Aurélie a déroulé devant Mathieu un rouleau de papier peint de trois mètres. Toute la liste. Le linge, la piscine, le vaccin, les choses vertes, le lapin (pas l’autre).',
        'Mathieu a lu jusqu’au bout, en silence. Puis il a dit : « Mais… tu penses à tout ça, tout le temps ? » Elle a dit oui. Il s’est assis par terre.',
        'Depuis, la liste est coupée en deux et scotchée sur le frigo, une colonne chacun. Mathieu a pris rendez-vous pour le vaccin tout seul. Aurélie a pleuré. Pour un vaccin. Ce n’était pas grave du tout.',
      ],
      diagnosis: 'Épuisement lié à la charge mentale non partagée. Rééquilibrage en cours, avec un conjoint de bonne volonté qui n’avait simplement pas vu. Pronostic : très bon.',
      invoice: '60 €. Réglés par Mathieu, qui a demandé s’il pouvait « prendre rendez-vous lui aussi, pour comprendre ».',
      reward: { icon: '📜', name: 'Le rouleau de la liste', desc: 'Trois mètres de papier peint. En bas, d’une autre écriture : « Je prends la moitié. M. »' },
    },
    pause: {
      title: 'Rendez-vous avec moi',
      kind: 'reussite',
      stars: 3,
      text: [
        'Mathieu a organisé le premier rendez-vous seul, de A à Z : repas, sacs, doudous. Il a oublié le lapin. Il est allé le racheter à 19 h 45.',
        'Aurélie a passé une heure à la médiathèque. Elle n’a rien emprunté. Elle s’est assise dans un fauteuil et elle a regardé la pluie. Elle a dit que c’était « comme la voiture, mais en mieux, parce que c’est permis ».',
        'Le jeudi est devenu « le jeudi d’Aurélie ». Mathieu a déplacé son foot au mardi. Les enfants l’appellent « le jour où maman disparaît et revient de bonne humeur ».',
      ],
      diagnosis: 'Restauration d’un espace personnel légitime, dont l’organisation est enfin partagée. La culpabilité diminue à mesure que le besoin est reconnu.',
      invoice: '60 €. Plus un dessin de Léna : maman dans un fauteuil, avec écrit « CHUT ».',
      reward: { icon: '🛋️', name: 'Le dessin « CHUT »', desc: 'Maman dans un fauteuil, un livre fermé, un grand sourire. Signé Léna, 7 ans.' },
    },
    voiture: {
      title: 'Le parking des quatre minutes',
      kind: 'progres',
      stars: 2,
      text: [
        'Aurélie a gardé ses quatre minutes. Puis six. Puis dix, avec de la musique. Elle a arrêté de culpabiliser vers la troisième semaine.',
        'Rien n’a changé à la maison. Mais elle rentre un peu plus reposée, et elle a compris que son besoin n’était pas un défaut de fabrication.',
        'Le voisin, qui la voit tous les soirs immobile dans sa voiture, a fini par venir frapper à la vitre pour demander si elle avait besoin d’un câble de démarrage. Elle a ri pendant une heure.',
      ],
      diagnosis: 'Déculpabilisation réussie, mais la charge mentale reste entière. Il faudra en parler avec Mathieu, un jour. Peut-être pendant les dix minutes.',
      invoice: '60 €. Réglés depuis la voiture, moteur coupé, par virement. Avec la mention : « tic, tic ».',
      reward: { icon: '🦕', name: 'Le dinosaure d’hibernation', desc: 'Noé dit qu’il garde votre cabinet. Il le garde très bien.' },
    },
    planning: {
      title: 'La liste de la liste',
      kind: 'rate',
      stars: 0,
      text: [
        'Aurélie a appliqué les quinze conseils. Méditation à 5 h 40, avant le réveil des enfants. Bain relaxant (interrompu par Jules). Journal de gratitude (deux lignes, puis plus de stylo, Noé l’avait mis dans le congélateur).',
        'Elle a maintenant quinze choses de plus sur sa liste. Elle se sent nulle de ne pas réussir à se détendre correctement.',
        'Elle a annulé le rendez-vous suivant. Motif : « gastro ». Vous n’y croyez qu’à moitié.',
      ],
      diagnosis: 'Conseils ajoutés à une charge déjà débordante. Il fallait enlever, pas ajouter.',
      invoice: '60 €. Payés en retard, avec un mot d’excuse pour le retard. Elle s’excuse même auprès de la comptabilité.',
      reward: { icon: '🧾', name: 'Les quinze conseils', desc: 'Une feuille froissée, cochée à 2 sur 15. Au dos : la liste de courses.' },
    },
    fuite: {
      title: 'Pardon, pardon, pardon',
      kind: 'gene',
      stars: 0,
      text: [
        'Aurélie est repartie convaincue d’être une mauvaise mère, ce qui était exactement ce qu’elle craignait en venant.',
        'Le soir, elle est restée huit minutes dans la voiture. Elle a pleuré pendant sept.',
        'Elle n’a pas repris rendez-vous. Le dinosaure est toujours sur votre tapis. Vous n’osez pas le jeter. Il vous rappelle qu’il vaut mieux se taire que blesser.',
      ],
      diagnosis: 'Une remarque culpabilisante face à une patiente déjà submergée par la culpabilité. L’alliance n’a pas survécu. Ça arrive. Ça ne doit pas arriver souvent.',
      invoice: '60 €. Laissés sur le fauteuil, en pièces, avec un dinosaure.',
      reward: { icon: '🦖', name: 'Le dinosaure oublié', desc: 'Il est resté sur le tapis. Il vous regarde. Il a raison.' },
    },
  },
}
