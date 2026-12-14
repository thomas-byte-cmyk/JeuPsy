import type { Patient } from '../../engine/types'

/**
 * PHILIPPE — Le philosophe dépressif
 * Ce qu'il dit : il se demande quel est le sens d'un grille-pain. Et du reste.
 * Ce qui se passe vraiment : prof de philo en arrêt depuis trois semaines. Depuis que sa fille est partie
 * faire ses études à Lyon, il intellectualise tout pour ne rien sentir. Le grille-pain, c'est elle qui
 * faisait les toasts le dimanche. Il est triste, fatigué, il ne dort plus bien : un vrai moment dépressif,
 * qu'on prend au sérieux, sans le noyer sous les citations.
 *
 * Il faut ne PAS débattre de philosophie avec lui (il gagne, et il se cache), ne PAS le brusquer
 * avec des conseils, et le ramener doucement du concept vers le ressenti.
 */
export const philippe: Patient = {
  id: 'philippe',
  name: 'Philippe Vernaison',
  age: '54 ans',
  job: 'Professeur de philosophie (en arrêt)',
  archetype: 'Le philosophe dépressif',
  motif: '« Se demande quel est le sens d’un grille-pain. Et du reste. » (La secrétaire : « Il a demandé si le parking était “un lieu ou un non-lieu”. »)',
  difficulty: 2,
  file: [
    'Professeur de philosophie en terminale depuis 27 ans. En arrêt maladie depuis trois semaines.',
    'Adressé par son médecin traitant : « fatigue, sommeil perturbé, perte d’élan ». Pas d’idées noires signalées.',
    'Est arrivé avec un livre de Kierkegaard qu’il n’a, de son propre aveu, « pas ouvert depuis le parking ».',
  ],
  characters: {
    philippe: {
      name: 'Philippe',
      color: '#6D5A8C',
      look: {
        skin: '#E8C2A0',
        hair: '#7A7570',
        hairStyle: 'blanc',
        outfit: '#5C6B5A',
        outfit2: '#D9D2C3',
        facial: 'barbe',
        accessories: ['lunettes-rondes', 'echarpe'],
        build: 'fin',
      },
    },
  },
  decor: { time: 'matin', accent: '#7D6B9E', seat: 'fauteuil', props: ['pluie'] },
  startGauges: { confiance: 30, bienEtre: 20, relation: 25 },
  clues: {
    grillepain: 'Le grille-pain, c’est sa fille qui s’en servait. Les toasts du dimanche.',
    lyon: 'Sa fille Inès est partie étudier à Lyon en septembre.',
    concepts: 'Il parle en concepts pour ne pas parler de ce qu’il ressent.',
    sommeil: 'Il se réveille à 4 h du matin et « pense au néant jusqu’au réveil ».',
    fierte: 'Il n’ose pas dire à Inès qu’elle lui manque, « pour ne pas peser ».',
  },
  retour: {
    '*': [
      { s: 'narr', t: 'Philippe est de retour. Il pose le même livre de Kierkegaard sur ses genoux. Le marque-page n’a pas bougé d’une ligne.' },
    ],
    toasts: [
      { s: 'narr', t: 'Philippe est de retour. Il sent légèrement le pain grillé. Il a l’air d’avoir dormi un peu plus.' },
      { s: 'philippe', m: 'content', t: 'Inès est rentrée dimanche. On a fait des toasts. Ils étaient brûlés. C’était parfait.' },
    ],
    lettre: [
      { s: 'narr', t: 'Philippe est de retour. Il tient une enveloppe timbrée de Lyon. Il ne l’ouvre pas devant vous, mais il la tapote de temps en temps, comme pour vérifier qu’elle est toujours là.' },
    ],
    reflexion: [
      { s: 'narr', t: 'Philippe est de retour. Il dit qu’il a « beaucoup réfléchi ». Ses cernes confirment : surtout vers 4 h du matin.' },
    ],
    socrate: [
      { s: 'narr', t: 'Philippe est de retour. Il a apporté un deuxième livre. « Pour la suite de notre débat. » Vous sentez que la séance va être longue.' },
    ],
    planning: [
      { s: 'narr', t: 'Philippe est de retour. Il a fait du sport trois fois, s’est couché à 22 h tous les soirs, et a mangé cinq fruits par jour. Il se sent exactement pareil.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un homme grand et voûté entre en s’excusant auprès de la porte. Il s’assoit, pose un gros livre sur ses genoux, et regarde la pluie comme on regarde un vieil ennemi.' },
        { s: 'philippe', m: 'neutre', t: 'Bonjour. Mon médecin pense que je suis déprimé. Moi, je pense que je suis lucide. Nous avons convenu de vous laisser trancher.' },
        { s: 'philippe', m: 'pensif', t: 'Ce matin, j’ai regardé mon grille-pain pendant vingt minutes. Je me suis demandé à quoi il servait. Et puis, par extension, à quoi servait tout le reste.' },
      ],
      choices: [
        { t: 'Vingt minutes devant un grille-pain. Qu’est-ce qui vous a retenu là ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'grillepain' },
        { t: 'Le sens de la vie, vaste question. Qu’en dit Camus ?', tag: 'absurde', fx: { bienEtre: 5, comprehension: -5, set: ['debat'] }, next: 'camus' },
        { t: 'Lucide ou déprimé… on peut être les deux. Comment vous sentez-vous, ces temps-ci ?', tag: 'empathie', fx: { confiance: 10, relation: 10 }, next: 'comment' },
        { t: 'Il faut vous remettre au sport. C’est prouvé, ça aide.', tag: 'conseil', fx: { confiance: -10, bienEtre: -5, set: ['conseil_sport'] }, next: 'sport' },
      ],
    },

    // ───────── DISCUSSION ─────────
    grillepain: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Ce qui m’a retenu ? Je ne sais pas. Il est rouge. Un peu ridicule. Il fait un bruit de ressort quand il éjecte, « tchouk ».' },
        { s: 'philippe', m: 'neutre', t: 'Moi, je ne mange pas de toasts. Je n’en ai jamais mangé. C’est… ce n’était pas mon grille-pain.' },
      ],
      fx: { clues: ['grillepain'] },
      choices: [
        { t: 'Ce n’était pas votre grille-pain. C’était celui de qui ?', tag: 'curiosite', fx: { comprehension: 15, confiance: 5 }, next: 'ines' },
        { t: '(Silence. Le laisser continuer.)', tag: 'silence', fx: { relation: 10, bienEtre: 5 }, next: 'silence_tchouk' },
        { t: 'Un grille-pain, c’est un objet. Les objets n’ont pas de sens en eux-mêmes.', tag: 'jugement', fx: { confiance: -10, set: ['debat'] }, next: 'camus' },
      ],
    },
    silence_tchouk: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. La pluie tape contre la vitre. Philippe tourne une page de son livre sans la lire, puis la remet en place.' },
        { s: 'philippe', m: 'triste', t: 'Le dimanche, ma fille faisait des toasts. Pour nous deux. Elle les brûlait toujours. On les mangeait quand même, en se disputant sur Spinoza.' },
      ],
      fx: { clues: ['grillepain'] },
      next: 'ines',
    },
    comment: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Comment je me sens… Voilà une question que je pose rarement. En général, je demande « qu’est-ce que le sentiment ? ». C’est plus confortable : ça dure deux heures et ça ne concerne personne.' },
        { s: 'philippe', m: 'triste', t: 'Je suis fatigué. Je me réveille à 4 h. Je reste allongé, et je pense au néant jusqu’à ce que le réveil sonne. Le néant est très bavard, à 4 h du matin.' },
      ],
      fx: { clues: ['sommeil', 'concepts'] },
      choices: [
        { t: 'Et à 4 h du matin, qu’est-ce qu’il vous dit, ce néant ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'quatre_heures' },
        { t: 'Ça doit être épuisant, ces nuits-là.', tag: 'empathie', fx: { relation: 10, bienEtre: 5 }, next: 'quatre_heures' },
        { t: 'Avez-vous essayé la tisane ? La camomille, c’est très bien.', tag: 'conseil', fx: { confiance: -5, patience: -3 }, next: 'tisane' },
      ],
    },
    tisane: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'La camomille. Oui. J’ai essayé. J’ai fini par lire l’étiquette à 4 h 20. « Infusion apaisante. » J’ai trouvé l’adjectif présomptueux.' },
        { s: 'philippe', m: 'pensif', t: 'Pardon. Je suis désagréable. C’est que tout le monde a un conseil. Ma sœur m’a offert un livre de développement personnel. Il s’appelle « Choisis la joie ». Je n’ai pas su par quel bout le prendre.' },
      ],
      next: 'quatre_heures',
    },
    camus: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'content', t: 'Ah ! Camus ! « Il faut imaginer Sisyphe heureux. » Oui, mais vous remarquerez qu’il ne dit pas comment. C’est très pratique, de ne pas dire comment.' },
        { s: 'philippe', m: 'rire', t: 'Et puis il y a Cioran, qui dit l’inverse avec beaucoup plus de style. Et Schopenhauer, qui ne riait jamais, sauf à propos de Hegel. Vous voulez que je vous fasse le plan en trois parties ?' },
        { s: 'narr', t: 'Il s’anime. Ses yeux brillent. Pendant quelques minutes, on dirait un homme en pleine forme. Puis il s’arrête, et il a l’air plus fatigué qu’avant.' },
      ],
      fx: { clues: ['concepts'] },
      choices: [
        { t: 'Vous vous êtes animé. Et là, d’un coup, vous avez l’air épuisé.', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'masque' },
        { t: 'Et Nietzsche, alors ? « Ce qui ne me tue pas me rend plus fort » ?', tag: 'absurde', fx: { patience: -8, set: ['debat2'] }, next: 'nietzsche' },
        { t: 'C’est passionnant. Mais vous, Philippe, qu’est-ce que vous en pensez ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'masque' },
      ],
    },
    nietzsche: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'rire', t: 'Nietzsche ! Qui a fini en embrassant un cheval à Turin ! Excellente pioche. Alors, figurez-vous qu’en 1889…' },
        { s: 'narr', t: 'Vingt minutes passent. Vous en savez désormais beaucoup sur Turin, sur les chevaux, et sur la moustache de Nietzsche. Sur Philippe, rien du tout.' },
        { s: 'philippe', m: 'content', t: 'Quel plaisir ! Ça faisait des semaines que je n’avais pas eu de vraie discussion. Vous êtes une excellente élève.' },
      ],
      fx: { set: ['debat'] },
      choices: [
        { t: 'Des semaines sans vraie discussion ? Pourquoi ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'ines' },
        { t: 'Merci. Vous aussi, vous êtes un excellent professeur. Reprenons la semaine prochaine ?', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_socrate' },
      ],
    },
    sport: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'Le sport. Oui. Mon médecin aussi. Et ma sœur. Et la pharmacienne. Et un monsieur dans le bus, qui ne me connaissait pas.' },
        { s: 'philippe', m: 'triste', t: 'Le problème, ce n’est pas que je ne sais pas quoi faire. C’est que je n’ai envie de rien. Même pas de ne rien faire. Vous voyez la nuance ?' },
      ],
      choices: [
        { t: 'Je vois la nuance. Pardon, j’ai répondu trop vite. Racontez-moi ce « rien ».', tag: 'empathie', fx: { confiance: 10, relation: 10 }, next: 'comment' },
        { t: 'Raison de plus ! Il faut se forcer un peu, au début.', tag: 'conseil', fx: { confiance: -10, bienEtre: -10 }, next: 'fin_planning' },
      ],
    },

    // ───────── EXPLORATION ─────────
    masque: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'pensif', t: '…C’est vrai. Quand je parle de Camus, je vais bien. C’est un peu comme mettre la veste du professeur. Dedans, on tient debout.' },
        { s: 'philippe', m: 'triste', t: 'Et quand j’enlève la veste, il n’y a… pas grand-chose. Un monsieur fatigué devant un grille-pain.' },
      ],
      fx: { clues: ['concepts'], set: ['veste'] },
      choices: [
        { t: 'Parlez-moi de ce monsieur fatigué. Celui sans la veste.', tag: 'empathie', fx: { relation: 15, confiance: 10 }, next: 'ines' },
        { t: 'Et le grille-pain, d’ailleurs : pourquoi celui-là ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'ines' },
      ],
    },
    quatre_heures: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'triste', t: 'Il me dit que la maison est trop grande. Que plus personne ne descend l’escalier en courant parce qu’elle est en retard au lycée. Que le grille-pain n’a plus fait « tchouk » depuis septembre.' },
      ],
      fx: { clues: ['sommeil'] },
      next: 'ines',
    },
    ines: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Ma fille. Inès. Dix-neuf ans. Elle est partie à Lyon en septembre, en licence de… philosophie. Évidemment.' },
        { s: 'philippe', m: 'content', t: 'Je suis très fier. Vraiment. Elle a choisi sa voie, elle est heureuse, elle m’envoie des photos de la Saône. C’est exactement ce que je voulais pour elle.' },
        { s: 'philippe', m: 'triste', t: 'C’est juste que… la maison ne fait plus de bruit. Sa mère et moi, on est séparés depuis longtemps. Il n’y a plus que moi. Et le grille-pain.' },
      ],
      fx: { clues: ['lyon'] },
      choices: [
        { t: 'Elle vous manque.', tag: 'ecoute', fx: { comprehension: 15, relation: 15, set: ['manque'] }, next: 'manque' },
        { t: 'C’est le syndrome du nid vide. C’est très fréquent, vous savez.', tag: 'conseil', fx: { comprehension: 5, confiance: -5 }, next: 'nid_vide' },
        { t: 'Et elle, elle sait que la maison est silencieuse ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'peser' },
      ],
    },
    nid_vide: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'Le nid vide. Oui. J’ai lu. On m’a classé. C’est presque rassurant, d’être une catégorie. Ça évite d’être quelqu’un.' },
        { s: 'philippe', m: 'pensif', t: 'Mais la catégorie ne dit pas pourquoi je n’ose pas l’appeler.' },
      ],
      next: 'peser',
    },
    manque: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Philippe ouvre la bouche pour corriger. Pour nuancer. Pour citer quelqu’un. Il ne trouve personne à citer.' },
        { s: 'philippe', m: 'larmes', t: 'Oui. Elle me manque. C’est idiot. Elle est à une heure de train.' },
        { s: 'philippe', m: 'triste', t: 'C’est la première phrase simple que je dis depuis trois semaines. Ça fait une drôle d’impression. Comme de marcher pieds nus.' },
      ],
      fx: { bienEtre: 10, relation: 10 },
      next: 'peser',
    },
    peser: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Quand elle appelle, je lui parle de ses cours. De Kant, de Descartes. Je lui donne des conseils de dissertation. Je ne lui dis pas que je dors mal. Ni qu’elle me manque.' },
        { s: 'philippe', m: 'triste', t: 'Je ne veux pas peser. Elle commence sa vie. Un père triste, c’est un sac à dos de trente kilos. Je préfère qu’elle voyage léger.' },
      ],
      fx: { clues: ['fierte'] },
      choices: [
        { t: 'Lui dire qu’elle vous manque, ce n’est pas lui donner un sac à dos. C’est lui dire qu’elle compte.', tag: 'empathie', fx: { comprehension: 10, relation: 10, set: ['dire'] }, next: 'nuance' },
        { t: 'Avant de penser à elle : est-ce que vous allez mal au point d’avoir des idées noires ?', tag: 'direct', fx: { confiance: 10, comprehension: 10, set: ['securite'] }, next: 'securite' },
        { t: 'Vous la protégez. Mais qui vous protège, vous ?', tag: 'ecoute', fx: { comprehension: 15, relation: 5 }, next: 'nuance' },
      ],
    },
    securite: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'surpris', t: 'Vous posez la question franchement. C’est… respectable.' },
        { s: 'philippe', m: 'pensif', t: 'Non. Je n’ai pas envie de mourir. J’ai envie que ça aille mieux, et je ne sais plus comment on fait. Ce n’est pas la même chose, et je vous remercie de faire la différence.' },
        { s: 'narr', t: 'Vous notez : « Pas d’idées noires. Fatigue, tristesse, isolement. À suivre, avec le médecin traitant. » Philippe vous regarde écrire, comme rassuré d’être pris au sérieux.' },
      ],
      fx: { confiance: 10, bienEtre: 5 },
      next: 'nuance',
    },
    nuance: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Bon. Je vous ai beaucoup parlé de grille-pain pour un homme qui ne mange pas de toasts.' },
        { s: 'philippe', m: 'neutre', t: 'Et maintenant, docteure ? Qu’est-ce qu’on fait d’un philosophe qui ne sait plus à quoi servent les choses ?' },
      ],
      choices: [
        { t: 'Et si vous appreniez à faire des toasts ? Pour la prochaine fois qu’Inès rentre.', tag: 'curiosite', next: 'fin_toasts_branche' },
        { t: 'Écrivez-lui. Pas une dissertation. Juste ce que vous m’avez dit aujourd’hui.', tag: 'empathie', next: 'fin_lettre_branche' },
        { t: 'Sport trois fois par semaine, coucher à 22 h, cinq fruits et légumes. Et ça ira mieux.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_planning' },
      ],
    },
    fin_toasts_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'comprehension', min: 45 }, { flag: 'manque' }] }, next: 'fin_toasts' }],
      else: 'fin_toasts_flou',
    },
    fin_lettre_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { gauge: 'relation', min: 50 }, next: 'fin_lettre' }],
      else: 'fin_toasts_flou',
    },
    fin_toasts: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'philippe', m: 'surpris', t: 'Faire des toasts. Moi.' },
        { s: 'philippe', m: 'rire', t: 'Vingt-sept ans d’enseignement, et la prescription la plus vertigineuse qu’on m’ait faite tient en deux tranches de pain de mie.' },
        { s: 'philippe', m: 'content', t: 'Je vais l’appeler. Pas pour Kant. Pour lui demander combien de temps on laisse le pain. Elle va se moquer de moi. J’ai hâte.' },
      ],
      ending: 'toasts',
    },
    fin_toasts_flou: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Oui. Peut-être. C’est une idée. Je vais… y réfléchir.' },
        { s: 'narr', t: 'Il dit « y réfléchir » comme on range un dossier dans une armoire qu’on n’ouvre plus. Il vous serre la main, poliment. Il reprendra rendez-vous. Probablement.' },
      ],
      ending: 'reflexion',
    },
    fin_lettre: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Une lettre. Sans plan en trois parties. Sans citation.' },
        { s: 'philippe', m: 'larmes', t: '« Inès, tu me manques. La maison est trop calme. Je suis fier de toi. Ton père, qui ne sait pas se servir d’un grille-pain. » …Ça tiendrait sur une carte postale.' },
        { s: 'philippe', m: 'content', t: 'C’est la dissertation la plus courte de ma carrière. Je crois que c’est la meilleure.' },
      ],
      ending: 'lettre',
    },
    fin_socrate: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'rire', t: 'Avec plaisir ! La prochaine fois, je vous apporte Spinoza. Vous allez adorer l’Éthique. Cinq parties, démontrées comme de la géométrie.' },
        { s: 'narr', t: 'Il part de très bonne humeur. Vous réalisez, après la porte, que vous avez passé la séance à prendre un cours. Excellent cours, d’ailleurs.' },
      ],
      ending: 'socrate',
    },
    fin_planning: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'Sport, sommeil, fruits. Très bien. Je vais appliquer. Avec rigueur.' },
        { s: 'narr', t: 'Il note tout dans la marge de son Kierkegaard, sous une phrase sur le désespoir. Il a l’air d’un élève qui a compris l’exercice, et pas du tout la leçon.' },
      ],
      ending: 'planning',
    },
  },
  endings: {
    toasts: {
      title: 'Le sens du grille-pain',
      kind: 'reussite',
      stars: 3,
      text: [
        'Philippe a appelé Inès le soir même. Il lui a demandé combien de temps on laissait le pain. Elle a ri pendant deux minutes. Puis elle a demandé : « Papa, ça va ? » Et, pour la première fois, il a répondu la vérité.',
        'Elle est rentrée le dimanche suivant. Ils ont brûlé les toasts. Ensemble. Ils ont débattu de Spinoza avec la bouche pleine de miettes.',
        'Philippe a repris le travail deux semaines plus tard, en accord avec son médecin. Il a commencé son premier cours par : « Aujourd’hui : le grille-pain. »',
      ],
      diagnosis: 'Épisode dépressif réactionnel au départ de sa fille, masqué par l’intellectualisation. Relancé par une prescription très peu académique. À suivre en séances, en lien avec le médecin traitant.',
      invoice: '60 €. Payés par chèque, avec, au dos, une citation. Pour une fois, c’est de lui : « Le sens, c’est quand quelqu’un mange avec toi. »',
      reward: { icon: '🍞', name: 'Le grille-pain rouge', desc: 'Il fait « tchouk ». Philippe dit que c’est « le son de l’existence qui revient ».' },
    },
    lettre: {
      title: 'La plus courte dissertation du monde',
      kind: 'reussite',
      stars: 3,
      text: [
        'Philippe a écrit la carte le soir même. Quatre lignes. Il a mis trois jours à la poster.',
        'Inès a appelé le lendemain de la réception, à 23 h, en pleurant un peu. Elle a dit : « Moi aussi tu me manques, mais j’osais pas, je voulais pas que tu t’inquiètes. » Ils ont ri de s’être protégés l’un l’autre comme deux idiots.',
        'Depuis, ils s’écrivent. Des cartes. Courtes. Sans citations. Philippe les garde dans le Kierkegaard, qui sert enfin à quelque chose.',
      ],
      diagnosis: 'Déblocage de l’expression émotionnelle par l’écrit, terrain sur lequel il se sent en sécurité. La tristesse est toujours là, mais elle circule. Suivi à poursuivre.',
      invoice: '60 €. Plus une carte, pour vous : « Merci. Ça tient en un mot. »',
      reward: { icon: '💌', name: 'La carte de Lyon', desc: 'Une vue de la Saône. Au dos, l’écriture d’Inès : « Toi aussi. »' },
    },
    reflexion: {
      title: 'Je vais y réfléchir',
      kind: 'progres',
      stars: 1,
      text: [
        'Philippe y a réfléchi. Beaucoup. À 4 h du matin, surtout.',
        'Il n’a pas appelé Inès cette semaine-là. Mais il a regardé le grille-pain en se disant que, peut-être, un jour. C’est un début.',
        'Il est revenu à la séance suivante, ce qui, chez un homme qui doute de l’utilité de tout, est un signe encourageant.',
      ],
      diagnosis: 'Alliance en construction, élaboration encore très intellectuelle. Il fallait sans doute aller plus doucement, et plus près de ce qu’il ressent.',
      invoice: '60 €. Réglés en liquide, avec l’appoint exact. Philippe a dit : « C’est la seule chose dont je sois certain aujourd’hui. »',
      reward: { icon: '📖', name: 'Le marque-page immobile', desc: 'Il est resté à la page 12 de Kierkegaard. Peut-être pour toujours.' },
    },
    socrate: {
      title: 'Le banquet (sans le banquet)',
      kind: 'inattendu',
      stars: 1,
      text: [
        'Philippe a adoré sa séance. Il a dit à son médecin que vous étiez « une interlocutrice de premier ordre ».',
        'Il est revenu la semaine suivante avec Spinoza. Puis avec Pascal. Vous avez désormais un très bon niveau en philosophie du XVIIe siècle.',
        'Mais Philippe dort toujours mal. Et il n’a toujours pas parlé d’Inès. Le débat est un très bel endroit pour se cacher.',
      ],
      diagnosis: 'Collusion intellectuelle : la séance a servi de salle de cours. Très agréable, mais la tristesse est restée dans le couloir.',
      invoice: '60 €. Plus une bibliographie de quatre pages, « pour la semaine prochaine ».',
      reward: { icon: '🏛️', name: 'Le buste de Socrate', desc: 'En plâtre. Philippe l’a offert « pour l’ambiance ». Il vous regarde pendant les séances.' },
    },
    planning: {
      title: 'Choisis la joie (en trois prises par jour)',
      kind: 'rate',
      stars: 0,
      text: [
        'Philippe a appliqué le programme avec une rigueur parfaite : sport, sommeil, fruits. Il a perdu deux kilos et toute envie de recommencer.',
        'Il a conclu, avec une logique implacable, que s’il allait toujours mal en faisant tout bien, c’est que le problème venait de lui.',
        'Son médecin vous a envoyé un courrier poli : « Il faudrait peut-être d’abord l’écouter. » Vous l’avez rangé dans un tiroir, un peu vexée, et beaucoup d’accord.',
      ],
      diagnosis: 'Conseils d’hygiène de vie donnés avant d’avoir entendu la souffrance. Justes sur le fond, à côté sur le moment.',
      invoice: '60 €. Payés par virement, objet : « Programme appliqué. »',
      reward: { icon: '🍎', name: 'La corbeille de fruits', desc: 'Cinq fruits. Philippe l’a déposée à l’accueil. Il en manque un. Il l’a mangé, par principe.' },
    },
  },
}
