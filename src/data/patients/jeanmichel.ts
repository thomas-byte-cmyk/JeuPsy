import type { Patient } from '../../engine/types'

/**
 * JEAN-MICHEL — Le patient qui parle trop
 * Ce qu'il dit : tout. Absolument tout. Sauf la réponse à la question.
 * Ce qui se passe vraiment : sa femme Josiane lui a lancé un ultimatum (« trouve quelqu'un d'autre à
 * qui parler »). Il parle sans arrêt parce que le silence lui rappelle son père, qui ne parlait jamais,
 * et parce que depuis la retraite, plus personne ne l'écoute vraiment.
 *
 * Mécanique : chaque digression use la patience de la psy. Interrompre brutalement le vexe.
 * Le silence, paradoxalement, est l'arme absolue.
 */
export const jeanmichel: Patient = {
  id: 'jeanmichel',
  name: 'Jean-Michel Verbiage',
  age: '66 ans',
  job: 'Ancien commentateur de courses hippiques',
  archetype: 'Le patient qui parle trop',
  motif: '« A appelé pour prendre rendez-vous. L’appel a duré 52 minutes. La secrétaire a demandé un arrêt maladie. »',
  difficulty: 2,
  file: [
    'Retraité depuis un an. Marié à Josiane depuis 41 ans.',
    'A commenté 6 000 courses à l’hippodrome. A, selon ses propres mots, « commenté aussi tout le reste ».',
    'Conseil de la secrétaire : « Prévoyez de l’eau. Pour vous. »',
  ],
  characters: {
    jm: {
      name: 'Jean-Michel',
      color: '#B5651D',
      look: {
        skin: '#E8B796',
        hair: '#D9D4CC',
        hairStyle: 'blanc',
        outfit: '#9C2F2F',
        outfit2: '#E9D8A6',
        facial: 'bouc',
        accessories: ['noeud-pap'],
        build: 'large',
      },
    },
  },
  decor: { time: 'midi', accent: '#D9A441', seat: 'fauteuil', props: ['chronometre'] },
  startGauges: { confiance: 60, bienEtre: 55, relation: 30, patience: 75 },
  clues: {
    ultimatum: 'Josiane lui a dit : « Trouve quelqu’un d’autre à qui parler, ou je pars chez ma sœur. »',
    retraite: 'Depuis la retraite, plus personne ne l’écoute. Avant, 4 000 personnes l’écoutaient chaque dimanche.',
    pere: 'Son père ne parlait jamais. Le silence, chez lui, voulait dire que quelque chose n’allait pas.',
    silence: 'Il n’a jamais supporté plus de trois secondes de silence.',
    josiane: 'Josiane parle, elle aussi. Mais il ne l’entend plus : il prépare sa prochaine phrase.',
  },
  // Quand Jean-Michel revient (la consultation est rejouée).
  retour: {
    '*': [
      { s: 'narr', t: 'Jean-Michel est de retour. Il parle déjà dans l’escalier. Il reprend exactement là où il s’était arrêté la dernière fois. Vous ne vous souvenez pas où c’était. Lui, si.' },
    ],
    horloge: [
      { s: 'narr', t: 'Jean-Michel est de retour. Il entre. Il s’assoit. Il ne dit rien pendant quatre secondes. Puis il regarde l’horloge, satisfait, comme un sportif qui vient de battre son record.' },
      { s: 'jm', m: 'content', t: 'Quatre secondes ! Josiane dit que je progresse. Elle m’a envoyé ici pour « l’entretien des acquis ». Comme une voiture.' },
    ],
    une_question: [
      { s: 'narr', t: 'Jean-Michel est de retour. Il a noté sa question du soir sur la paume de sa main, pour ne pas l’oublier : « Et toi ? ».' },
    ],
    baton: [
      { s: 'narr', t: 'Jean-Michel est de retour. Il tient le bâton de parole verni, gravé « J & J — 1983 ». Il vous le tend. Puis il le reprend. Puis il vous le tend.' },
      { s: 'jm', m: 'rire', t: 'Pardon. L’habitude. Josiane a dû le cacher dans le congélateur.' },
    ],
    baton_pluie: [
      { s: 'narr', t: 'Jean-Michel est de retour. Vous l’entendez arriver de loin : « shhhhhhhh ». Le bâton de pluie dépasse de sa poche.' },
    ],
    tangente: [
      { s: 'narr', t: 'Jean-Michel est de retour, ravi. Il a apporté des photos du ferry de 1987. Quarante-deux photos. Il vous dit qu’il a gardé « les meilleures » pour la fin.' },
    ],
    mime: [
      { s: 'narr', t: 'Jean-Michel est de retour. Il entre sans un mot, mime « bonjour », mime « ficus », mime « mon beau-frère avait le même », puis s’effondre sur le canapé.' },
      { s: 'jm', m: 'triste', t: 'J’en peux plus. Josiane non plus. Elle m’a dit : « Reparle. Mais pas trop. » C’est quoi, « pas trop » ?' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Il entre en parlant. Vous ne savez pas depuis quand il parle. Probablement depuis le parking.' },
        { s: 'jm', m: 'rire', t: '— et c’est là que j’ai dit au garçon : « Un café, mais pas un café comme à Longchamp en 1987, hein ! » Bonjour madame ! Quel beau cabinet ! C’est un ficus ? Mon beau-frère avait un ficus.' },
        { s: 'psy', t: 'Bonjour. Asseyez-vous. Qu’est-ce qui vous amène ?' },
        { s: 'jm', m: 'content', t: 'Ah ! Excellente question ! Ce qui m’amène. Alors, il faut remonter un peu. Vous connaissez Cabourg ? Non ? En 1987, j’étais au ferry pour Newhaven — enfin, non, Newhaven c’est après, d’abord il y a eu le poireau —' },
      ],
      choices: [
        { t: '« Le poireau » ?', tag: 'curiosite', fx: { patience: -10, bienEtre: 5, set: ['poireau'] }, next: 'poireau' },
        { t: '(Ne rien dire. Le regarder avec une bienveillance absolue.)', tag: 'silence', fx: { relation: 5 }, next: 'silence_rate' },
        { t: 'Monsieur Verbiage. Je vais vous arrêter gentiment : pourquoi êtes-vous ici, aujourd’hui ?', tag: 'direct', fx: { comprehension: 10, confiance: -5 }, next: 'recadrage1' },
        { t: 'Ça a l’air de vous faire du bien, de parler.', tag: 'empathie', fx: { relation: 10, patience: -5 }, next: 'bien_parler' },
      ],
    },

    // ───────── DISCUSSION : les digressions ─────────
    poireau: {
      phase: 'discussion',
      minutes: 9,
      lines: [
        { s: 'jm', m: 'rire', t: 'LE POIREAU ! Ah, madame, vous êtes une connaisseuse. Alors en 1987, le poireau était à 4 francs 50 le kilo au marché de Cabourg. QUATRE FRANCS CINQUANTE.' },
        { s: 'jm', m: 'content', t: 'Et mon cousin Didier — pas Didier de Lisieux, l’autre Didier, celui qui avait un bateau qui n’allait pas sur l’eau — mon cousin Didier me dit « Jean-Mi, avec le poireau, on peut faire fortune ».' },
        { s: 'jm', m: 'pensif', t: 'On n’a pas fait fortune. Mais quelle époque. Quelle époque ! Et donc le ferry —' },
        { s: 'narr', t: 'La pendule indique que la séance a commencé depuis seize minutes. Vous n’avez toujours aucune idée de la raison de sa venue.' },
      ],
      choices: [
        { t: 'Et le ferry, alors ?', tag: 'absurde', fx: { patience: -15, bienEtre: 10, set: ['ferry'] }, next: 'ferry' },
        { t: 'Jean-Michel. Pourquoi êtes-vous venu me voir ?', tag: 'direct', fx: { comprehension: 10 }, next: 'recadrage1' },
        { t: '(Poser le stylo. Croiser les mains. Attendre qu’il s’arrête tout seul.)', tag: 'silence', fx: { relation: 5, patience: -5 }, next: 'silence_rate' },
      ],
    },
    ferry: {
      phase: 'discussion',
      minutes: 12,
      lines: [
        { s: 'jm', m: 'rire', t: 'LE FERRY ! Alors là ! Vous allez adorer. Donc 1987, Ouistreham-Portsmouth. La mer est démontée. Force 7. Tout le monde est malade. Sauf moi.' },
        { s: 'jm', m: 'content', t: 'Et moi, qu’est-ce que je fais ? Je prends le micro du bar et je commente. Je commente la tempête, madame. Comme une course. « Et la vague numéro 4 qui remonte par l’extérieur ! »' },
        { s: 'jm', m: 'rire', t: 'Les gens vomissaient en riant. C’est ce jour-là que j’ai su que j’étais fait pour commenter.' },
        { s: 'jm', m: 'pensif', t: 'Bon. Où j’en étais ?' },
      ],
      choices: [
        { t: 'Et après, vous êtes allé où ? Newhaven ?', tag: 'absurde', fx: { patience: -20, bienEtre: 10 }, next: 'newhaven' },
        { t: 'Vous en étiez à : pourquoi vous êtes ici.', tag: 'direct', fx: { comprehension: 10, relation: 5 }, next: 'recadrage1' },
        { t: 'Vous commentez la tempête pour ne pas la sentir ?', tag: 'curiosite', fx: { comprehension: 15, relation: 10 }, next: 'commenter_tempete' },
      ],
    },
    newhaven: {
      phase: 'discussion',
      minutes: 10,
      lines: [
        { s: 'jm', m: 'rire', t: 'Newhaven ! Ah, Newhaven ! Alors, il faut savoir qu’à Newhaven, en 1987, il y avait un pub qui s’appelait « The Grumpy Duck ». Le Canard Grognon. Tenu par un certain Nigel.' },
        { s: 'jm', m: 'content', t: 'Nigel avait un chien, Biscuit, qui ne mangeait que du fromage français. Et la femme de Nigel, Margaret, faisait un pudding… mais un pudding, madame…' },
        { s: 'narr', t: 'Votre tasse de café est vide. Votre stylo a dessiné, tout seul, un canard grognon dans la marge de votre carnet.' },
      ],
      choices: [
        { t: 'Et ce pudding, alors ? Il y avait des raisins ?', tag: 'absurde', fx: { patience: -20, bienEtre: 5 }, next: 'tangente_fin' },
        { t: 'Jean-Michel. Stop. Qu’est-ce que vous fuyez, en me parlant de Nigel ?', tag: 'direct', fx: { comprehension: 15, confiance: -5 }, next: 'commenter_tempete' },
      ],
    },
    tangente_fin: {
      phase: 'conclusion',
      minutes: 15,
      lines: [
        { s: 'jm', m: 'rire', t: 'DES RAISINS ? Madame ! Des raisins de Corinthe, macérés dans le cherry de Nigel, qui lui venait de son oncle de Portsmouth, qui lui-même —' },
        { s: 'narr', t: 'Vingt minutes plus tard, vous connaissez l’arbre généalogique complet de Nigel, le régime de Biscuit et la recette du pudding. La séance est terminée depuis dix minutes.' },
        { s: 'jm', m: 'rire', t: 'Formidable ! Formidable séance ! On n’a parlé de rien, c’était merveilleux. À la semaine prochaine !' },
      ],
      ending: 'tangente',
    },
    bien_parler: {
      phase: 'discussion',
      lines: [
        { s: 'jm', m: 'surpris', t: 'Du bien ? Oh oui. Oh, oui, oui. Vous savez, j’ai été commentateur hippique pendant quarante ans. Quarante ans à parler dans un micro. 4 000 personnes chaque dimanche.' },
        { s: 'jm', m: 'pensif', t: 'Et puis la retraite. Et maintenant, je commente pour qui ? Pour la machine à café. Elle ne répond pas, la machine à café. Elle fait « pschhh ».' },
      ],
      fx: { clues: ['retraite'] },
      choices: [
        { t: 'Plus personne ne vous écoute, depuis.', tag: 'ecoute', fx: { comprehension: 10, relation: 10 }, next: 'personne' },
        { t: 'Et votre femme ? Elle ne vous écoute pas ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'recadrage1' },
        { t: 'Vous pourriez faire des podcasts !', tag: 'conseil', fx: { patience: -5, confiance: 5 }, next: 'podcast' },
      ],
    },
    podcast: {
      phase: 'discussion',
      minutes: 5,
      lines: [
        { s: 'jm', m: 'content', t: 'Des podcasts ! Mon petit-fils m’en a installé un. J’ai enregistré quatre heures sur les poireaux de 1987. Il y a eu deux écoutes.' },
        { s: 'jm', m: 'triste', t: 'Les deux, c’était moi. Pour vérifier le son.' },
      ],
      next: 'personne',
    },
    personne: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'triste', t: 'Personne. Enfin… si. Josiane. Ma femme. Mais Josiane, elle m’a dit un truc la semaine dernière.' },
      ],
      next: 'ultimatum',
    },
    recadrage1: {
      phase: 'discussion',
      lines: [
        { s: 'jm', m: 'surpris', t: 'Pourquoi je suis ici ? Ah. Oui. Bonne question. Directe. J’aime ça. Comme au départ d’une course : les stalles s’ouvrent, et —' },
        { s: 'jm', m: 'gene', t: '…Bon. D’accord. C’est Josiane. C’est ma femme. Elle m’a dit un truc.' },
      ],
      next: 'ultimatum',
    },
    silence_rate: {
      phase: 'discussion',
      minutes: 6,
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. Il ne remarque pas. Il ne remarque rien. Il continue sur sa lancée comme un cheval sans jockey.' },
        { s: 'jm', m: 'rire', t: '— et c’est là que le vétérinaire me dit « Jean-Michel, ce n’est pas un poney, c’est un grand chien ». Ha ! Vous imaginez ! Un grand chien ! Bon, j’arrête, je vois que vous m’écoutez, c’est rare, ça. C’est rare.' },
        { s: 'jm', m: 'pensif', t: 'Josiane, elle, elle ne m’écoute plus. Enfin, elle m’a dit un truc.' },
      ],
      fx: { set: ['silence1'] },
      next: 'ultimatum',
    },
    commenter_tempete: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'surpris', t: 'Pour ne pas la… Oh.' },
        { s: 'narr', t: 'Il s’arrête net. C’est la première fois en vingt-deux minutes. Le silence dure deux secondes. Il a l’air d’avoir mal.' },
        { s: 'jm', m: 'pensif', t: 'C’est possible. Quand on commente, on n’est pas dedans. On est au-dessus. Dans la cabine.' },
        { s: 'jm', m: 'triste', t: 'Josiane dit que je commente aussi notre mariage. Elle m’a dit un truc, la semaine dernière.' },
      ],
      fx: { set: ['cabine'], clues: ['silence'] },
      next: 'ultimatum',
    },

    // ───────── EXPLORATION ─────────
    ultimatum: {
      phase: 'exploration',
      fx: { clues: ['ultimatum'] },
      lines: [
        { s: 'jm', m: 'triste', t: 'Elle m’a dit : « Jean-Michel, trouve quelqu’un d’autre à qui parler. Sinon je pars chez ma sœur à Dieppe. »' },
        { s: 'jm', m: 'pensif', t: 'Alors j’ai cherché quelqu’un d’autre à qui parler. Et il y avait vous. Sur internet. Vous aviez l’air patiente.' },
        { s: 'jm', m: 'gene', t: 'Josiane trouve que je parle trop. Moi, je trouve que je parle… normalement. Avec une moyenne haute.' },
      ],
      choices: [
        { t: 'Et vous, qu’est-ce qui vous fait peur dans l’idée qu’elle parte ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: -5 }, next: 'peur_depart' },
        { t: 'Vous êtes venu ici pour qu’elle reste. C’est touchant.', tag: 'empathie', fx: { relation: 10, bienEtre: 10 }, next: 'touchant' },
        { t: 'Je vous propose un exercice : on va rester une minute en silence. Ensemble.', tag: 'silence', fx: { comprehension: 5 }, next: 'minute' },
        { t: 'Parlez-moi de Josiane. Qu’est-ce qu’elle aime ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'josiane' },
      ],
    },
    josiane: {
      phase: 'exploration',
      minutes: 6,
      lines: [
        { s: 'jm', m: 'content', t: 'Josiane ? Elle aime… les… Elle aime…' },
        { s: 'narr', t: 'Pour la première fois, Jean-Michel cherche ses mots. Il regarde le plafond comme si la réponse y était écrite.' },
        { s: 'jm', m: 'gene', t: 'Elle m’a parlé d’un club. De… d’aquarelle ? Ou d’aviron ? Un truc en A. Elle m’en a parlé longtemps. Je préparais ce que j’allais dire après.' },
        { s: 'jm', m: 'triste', t: 'Quarante et un ans de mariage, et je ne sais pas si ma femme peint ou si elle rame.' },
      ],
      fx: { clues: ['josiane'], comprehension: 10 },
      choices: [
        { t: 'Vous préparez votre prochaine phrase pendant qu’elle parle.', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'prochaine_phrase' },
        { t: 'Faisons une minute de silence. Pour vous entraîner à écouter.', tag: 'silence', fx: { comprehension: 5 }, next: 'minute' },
        { t: 'Il faudra lui demander. Ce soir.', tag: 'conseil', fx: { confiance: 5 }, next: 'conclusion' },
      ],
    },
    prochaine_phrase: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Oui. Toujours. Si je ne prépare pas la phrase d’après, il y a un blanc.' },
        { s: 'jm', m: 'triste', t: 'Et un blanc, à l’antenne, c’est la catastrophe. Trois secondes de blanc, et le directeur des programmes vous appelle.' },
        { s: 'jm', m: 'pensif', t: 'Et à la maison, avant, mon père… mon père, c’était que du blanc.' },
      ],
      next: 'pere',
    },
    peur_depart: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'neutre', t: 'Peur ? Oh, j’ai pas peur. Dieppe, c’est à deux heures. Il y a un très bon marché le samedi. Le poireau y est à —' },
        { s: 'jm', m: 'triste', t: 'J’ai peur que la maison soit silencieuse. Voilà. C’est ça. Que ça fasse comme chez mon père.' },
      ],
      next: 'pere',
    },
    touchant: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'surpris', t: 'Touchant ? Moi ? On m’a dit « bavard », « épuisant », « vous êtes encore là ? »… Jamais touchant.' },
        { s: 'jm', m: 'larmes', t: 'Bon. Ça me touche, que vous disiez que je suis touchant. Ça fait une boucle.' },
      ],
      fx: { relation: 5 },
      next: 'pere',
    },
    pere: {
      phase: 'exploration',
      fx: { clues: ['pere'] },
      lines: [
        { s: 'jm', m: 'pensif', t: 'Mon père était cheminot. Il ne parlait pas. Jamais. On mangeait en silence. Le silence, ça voulait dire qu’il était fâché. Ou que quelque chose allait mal.' },
        { s: 'jm', m: 'triste', t: 'Quand ma mère est tombée malade, il n’a rien dit. Pendant des semaines. Je l’ai appris par la voisine.' },
        { s: 'jm', m: 'pensif', t: 'Alors moi, je remplis. Je remplis tout. Comme ça personne n’apprend rien par la voisine.' },
      ],
      choices: [
        { t: '(Ne rien dire. Rester là, avec lui, dans ce silence-là.)', tag: 'silence', fx: { relation: 15, comprehension: 10 }, next: 'minute' },
        { t: 'Le silence, pour vous, c’est l’annonce d’une mauvaise nouvelle.', tag: 'ecoute', fx: { comprehension: 15, relation: 5, clues: ['silence'] }, next: 'mauvaise_nouvelle' },
        { t: 'Vous n’êtes pas votre père, vous savez.', tag: 'conseil', fx: { confiance: 5, bienEtre: 5 }, next: 'pas_pere' },
      ],
    },
    mauvaise_nouvelle: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'larmes', t: 'Oui. Voilà. C’est exactement ça. Quand ça se tait, c’est que ça va mal.' },
        { s: 'jm', m: 'pensif', t: 'Mais là, on se tait un peu, vous et moi. Et… ça ne va pas mal. C’est bizarre.' },
      ],
      next: 'minute',
    },
    pas_pere: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Non. Je suis son contraire. Lui c’était zéro mot, moi c’est tous les mots.' },
        { s: 'jm', m: 'triste', t: 'Mais Josiane dit que ça revient au même. Qu’à la fin, elle est aussi seule qu’avec un homme qui ne dit rien.' },
      ],
      fx: { comprehension: 10 },
      next: 'conclusion',
    },
    minute: {
      phase: 'exploration',
      scene: 'dim',
      minutes: 1,
      lines: [
        { s: 'narr', t: 'Une minute de silence. Vous la tenez. Jean-Michel ouvre la bouche à la troisième seconde. La referme. Ses doigts pianotent. Il commente intérieurement, ça se voit.' },
        { s: 'narr', t: 'Seconde 28 : il regarde l’horloge. Seconde 41 : il soupire. Seconde 50 : on entend la pendule. Tic. Tac. Seconde 60.' },
        { s: 'jm', m: 'surpris', t: '…C’est donc ça. Le bruit que fait une horloge.' },
        { s: 'jm', m: 'larmes', t: 'Je ne l’avais jamais entendu. Il y en a une chez nous depuis 1983.' },
      ],
      fx: { set: ['minute_tenue'], comprehension: 15, bienEtre: 10, relation: 10, clues: ['silence'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'La séance touche à sa fin. Jean-Michel s’est tu tout seul, ce qui, selon la secrétaire qui passe la tête par la porte, « n’est jamais arrivé ».' },
        { s: 'jm', m: 'pensif', t: 'Alors, madame. Qu’est-ce que je fais avec Josiane ? Vous avez le droit de parler longtemps, hein. Je vous dois bien ça.' },
      ],
      choices: [
        { t: 'Chaque soir, posez-lui une question. Une seule. Et écoutez toute la réponse sans préparer la suite.', tag: 'ecoute', next: 'fin_question' },
        { t: 'Achetez un bâton de parole. Celui qui l’a parle, l’autre écoute.', tag: 'conseil', next: 'fin_baton' },
        { t: 'Taisez-vous, tout simplement. Essayez de vous taire.', tag: 'jugement', fx: { confiance: -15, relation: -10 }, next: 'fin_taisez' },
      ],
    },
    fin_question: {
      phase: 'conclusion',
      lines: [],
      branch: [
        { if: { all: [{ flag: 'minute_tenue' }, { gauge: 'comprehension', min: 55 }] }, next: 'question_ok' },
      ],
      else: 'question_bof',
    },
    question_ok: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Une question. Une seule. Et j’écoute la réponse en entier. Même s’il y a des blancs.' },
        { s: 'jm', m: 'content', t: 'Je commencerai par : « L’aquarelle ou l’aviron ? »' },
        { s: 'narr', t: 'Il se lève, vous serre la main, et part. Sans rien ajouter. Vous restez quelques secondes à écouter l’horloge, vous aussi.' },
      ],
      ending: 'horloge',
    },
    question_bof: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'content', t: 'Une question par soir ! Très bien ! Je vais lui en poser une ce soir ! Je vais lui demander ce qu’elle pense du poireau de 1987 !' },
        { s: 'jm', m: 'rire', t: 'Et ensuite je lui raconterai ce que J’EN pense, parce que j’ai quand même un avis, hein !' },
      ],
      ending: 'une_question',
    },
    fin_baton: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { gauge: 'relation', min: 50 }, next: 'baton_ok' }],
      else: 'baton_pluie',
    },
    baton_ok: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Un bâton de parole. Comme dans les tribus. Ou à l’assemblée de copropriété, ça leur ferait du bien.' },
        { s: 'jm', m: 'content', t: 'Et je le donnerai à Josiane en premier. Elle n’a pas eu la parole depuis 1983.' },
      ],
      ending: 'baton',
    },
    baton_pluie: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'content', t: 'Un bâton ! Formidable ! Je sais exactement lequel. Il y en a un au marché de Dieppe. Un bâton de pluie. Ça fait « shhhhhhh ».' },
        { s: 'jm', m: 'rire', t: 'Comme ça, même quand je l’ai pas, il fait du bruit pour moi !' },
      ],
      ending: 'baton_pluie',
    },
    fin_taisez: {
      phase: 'conclusion',
      scene: 'shake',
      lines: [
        { s: 'jm', m: 'surpris', t: '…' },
        { s: 'narr', t: 'Jean-Michel vous regarde. Puis il sort un carnet et un stylo. Il écrit quelque chose. Il vous tend la page : « D’ACCORD. »' },
        { s: 'narr', t: 'Il se lève, et part sans un mot. Il vous fait un signe de la main depuis le couloir. Puis un deuxième. Puis il mime « au revoir » avec une grande expressivité.' },
      ],
      ending: 'mime',
    },
  },
  endings: {
    horloge: {
      title: 'Je vous écoute… depuis 45 minutes',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le soir même, Jean-Michel a demandé à Josiane : « L’aquarelle ou l’aviron ? » C’était l’aquarelle. Elle a parlé pendant vingt-cinq minutes. Il n’a rien dit. Il a juste écouté l’horloge du salon, et sa femme.',
        'Josiane a cru qu’il faisait un AVC. Elle a appelé leur fille. Puis elle a compris. Elle a pleuré un peu. Puis elle lui a montré ses aquarelles. Il y en a 140. Il ne savait pas.',
        'Elle n’est pas partie à Dieppe. Ils y sont allés ensemble, un samedi, pour le marché. Il a commenté le poireau. Elle a peint le port.',
      ],
      diagnosis: 'Logorrhée défensive face à un silence associé au danger. Première expérience de silence sécurisant réussie. On a parlé de la séance à la supervision. Pendant 45 minutes.',
      invoice: 'Réglé. Il a ajouté une aquarelle de Josiane, « Le port de Dieppe, vu par quelqu’un qu’on écoute ».',
      reward: { icon: '🕰️', name: 'Le tic-tac retrouvé', desc: 'Une aquarelle de Josiane : votre horloge, peinte d’après la description de Jean-Michel. Il en a parlé longtemps.' },
    },
    une_question: {
      title: 'Une question par soir (et beaucoup de réponses)',
      kind: 'progres',
      stars: 1,
      text: [
        'Jean-Michel pose désormais une question par soir à Josiane. Il écoute la réponse… jusqu’à la première virgule. Ensuite il enchaîne.',
        'Mais c’est mieux qu’avant. Josiane a obtenu trois phrases complètes cette semaine. Elle les a notées dans un carnet. Elle appelle ça « les miracles ».',
        'Il revient la semaine prochaine. Il a prévenu : il a « plein de choses à raconter ». Vous avez acheté un deuxième litre d’eau.',
      ],
      diagnosis: 'Prescription juste, mais posée trop tôt : il n’a pas encore senti que le silence pouvait être sûr. On y retournera.',
      invoice: 'Réglé. Il a mis 25 minutes à trouver sa carte bleue en racontant l’histoire de son portefeuille.',
      reward: { icon: '❓', name: 'Le carnet des miracles', desc: 'Une page photocopiée du carnet de Josiane : « Mardi : il m’a laissée finir ma phrase. »' },
    },
    baton: {
      title: 'Le bâton de parole',
      kind: 'progres',
      stars: 2,
      text: [
        'Jean-Michel a taillé lui-même un bâton de parole dans une branche du cerisier. Il l’a verni. Il l’a gravé « J & J — 1983 ».',
        'Le premier soir, il l’a donné à Josiane. Elle l’a gardé deux heures. Elle lui a parlé de l’aquarelle, de sa sœur, de sa peur qu’il s’ennuie à la retraite, et de la fois où il avait oublié leur anniversaire en commentant le tiercé.',
        'Il a tout écouté, en serrant les dents. Puis elle lui a rendu le bâton. Il a dit : « Merci. » Et il le lui a redonné.',
      ],
      diagnosis: 'Bon outil, bien investi. Le cadre externe fait le travail que la régulation interne ne fait pas encore. C’est une béquille, mais une très jolie béquille.',
      invoice: 'Réglé. Avec un mot : « Merci de m’avoir laissé parler. Et de m’avoir fait taire. Pas forcément dans cet ordre. »',
      reward: { icon: '🪵', name: 'Le bâton du cerisier', desc: 'Un mini-bâton de parole verni, gravé « Pour la dame patiente ».' },
    },
    baton_pluie: {
      title: 'Le bâton de pluie',
      kind: 'inattendu',
      stars: 1,
      text: [
        'Jean-Michel a acheté un bâton de pluie au marché de Dieppe. Il l’utilise comme bâton de parole. Quand il l’a, il parle. Quand Josiane l’a, il le lui reprend pour « montrer le bruit ».',
        'La maison résonne désormais d’un « shhhhhhh » permanent. Le voisin croit qu’ils ont une fuite. Le plombier est venu deux fois.',
        'Josiane, étrangement, trouve ça apaisant. Elle a l’impression qu’il pleut, et que Jean-Michel, enfin, se tait un peu pour écouter la pluie.',
      ],
      diagnosis: 'Détournement créatif de la prescription. Résultat clinique incertain, résultat acoustique indéniable.',
      invoice: 'Réglé en pièces. Il a secoué la monnaie comme un bâton de pluie avant de payer.',
      reward: { icon: '🌧️', name: 'Le bâton de pluie', desc: 'Shhhhhhh. Shhhhhhhhhh. Shh.' },
    },
    tangente: {
      title: 'La meilleure séance de sa vie (sur rien)',
      kind: 'inattendu',
      stars: 0,
      text: [
        'Jean-Michel est reparti en chantant. Il a raconté à Josiane qu’il avait « enfin trouvé quelqu’un qui s’intéresse vraiment au ferry de 1987 ».',
        'Josiane a souri poliment. Elle a fait sa valise le soir même, pour Dieppe. Puis elle l’a défaite, parce qu’il l’avait suivie dans la chambre pour lui parler du pub de Newhaven.',
        'Il a repris rendez-vous. Pour vous raconter la suite. Il y a, paraît-il, « un deuxième ferry ».',
      ],
      diagnosis: 'Collusion complète avec la défense. Vous êtes devenue son nouveau public. Votre patience a été soumise à une course d’endurance, et elle a perdu.',
      invoice: 'Réglé. Avec une photo dédicacée du ferry Ouistreham-Portsmouth. Il en a d’autres.',
      reward: { icon: '⛴️', name: 'Le ferry de 1987', desc: 'Une maquette du ferry. Sur la coque, quelqu’un a écrit « FORCE 7 » au feutre.' },
    },
    mime: {
      title: 'Le mime de la place du marché',
      kind: 'gene',
      stars: 1,
      text: [
        'Jean-Michel a pris votre conseil au pied de la lettre. Il ne parle plus. Du tout. Il communique par mimes, avec une expressivité de commentateur hippique.',
        'Josiane, qui voulait qu’il parle MOINS, se retrouve avec un mari qui joue « je vais chercher le pain » en traversant le salon au galop imaginaire.',
        'Au bout de trois jours, elle l’a supplié de reparler. Il a mimé « D’ACCORD ». Puis il a reparlé. Pendant six heures, pour rattraper.',
      ],
      diagnosis: 'Injonction brutale suivie d’une obéissance paradoxale. Rappel : « taisez-vous » n’est pas une technique validée. Même si, honnêtement, vous en aviez envie.',
      invoice: 'Il a mimé le paiement. Puis il a vraiment payé. En mimant le rendu de monnaie.',
      reward: { icon: '🎭', name: 'Le carnet « D’ACCORD »', desc: 'La page qu’il vous a tendue. Il a dessiné un petit cheval dans le coin.' },
    },
  },
}
