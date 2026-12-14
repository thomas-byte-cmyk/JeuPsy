import type { Patient } from '../../engine/types'

/**
 * GÉRARD — Le mari incompris
 * Ce qu'il dit : sa femme ne l'aime plus (poubelles, post-it sur les chaussettes).
 * Ce qui se passe vraiment : syndrome du nid vide. Depuis le départ de leur fils,
 * Gérard ne sait plus à quoi il sert, et Sylvie s'épanouit (poterie le jeudi).
 */
export const gerard: Patient = {
  id: 'gerard',
  name: 'Gérard Lambrequin',
  age: '54 ans',
  job: 'Contrôleur technique automobile',
  archetype: 'Le mari incompris',
  motif: '« Pense que sa femme ne l’aime plus. Parle beaucoup de poubelles. »',
  difficulty: 1,
  file: [
    'Marié à Sylvie depuis 1994. Un fils, Kévin, 23 ans.',
    'A pris rendez-vous lui-même, ce qui, d’après la secrétaire, « n’arrive jamais avec les hommes de cet âge ».',
    'A demandé au téléphone s’il fallait « venir à jeun ».',
  ],
  characters: {
    gerard: {
      name: 'Gérard',
      color: '#5B7DB1',
      look: {
        skin: '#F2C7A5',
        hair: '#8A8580',
        hairStyle: 'degarni',
        outfit: '#6C8EBF',
        outfit2: '#3F5D8A',
        facial: 'moustache',
        accessories: ['stylo'],
        build: 'large',
      },
    },
  },
  decor: { time: 'matin', accent: '#E9A23B', seat: 'fauteuil', props: ['sac-poubelle'] },
  startGauges: { confiance: 30, bienEtre: 30 },
  clues: {
    liste: 'Gérard se sent réduit à une ligne sur une liste de tâches.',
    postit: 'Le post-it se termine par un cœur. Gérard ne sait pas le lire.',
    kevin: 'Leur fils Kévin est parti vivre à Lyon il y a trois mois.',
    poterie: 'Sylvie fait de la poterie le jeudi. Elle rentre en chantant.',
    utile: 'Gérard ne sait plus à quoi il sert. Il a démonté trois fois une tondeuse qui marchait.',
    peur: 'Il n’a jamais dit à Sylvie qu’il avait peur qu’elle n’ait plus besoin de lui.',
  },
  // Quand Gérard revient (la consultation est rejouée) : il se souvient de la dernière fois.
  retour: {
    '*': [
      { s: 'narr', t: 'Gérard est de retour. Même sac de courses plié en huit. Il s’assoit au même endroit, exactement, comme pour ne pas déranger le coussin.' },
      { s: 'gerard', m: 'gene', t: 'Re-bonjour. Je reviens… parce que la dernière fois, je ne suis pas sûr d’avoir bien tout trié.' },
    ],
    vase: [
      { s: 'narr', t: 'Gérard est de retour. Il porte un bol de travers, emballé dans du papier journal, qu’il pose sur la table basse avec une immense fierté.' },
      { s: 'gerard', m: 'content', t: 'C’est moi qui l’ai fait. À la poterie. Avec Sylvie. Ça va mieux, hein ! Mais Sylvie dit que « ça ne fait pas de mal de revenir ».' },
      { s: 'gerard', m: 'gene', t: 'Alors je reprends depuis le début, si ça ne vous dérange pas. Pour être sûr de ne rien avoir oublié.' },
    ],
    tri: [
      { s: 'narr', t: 'Gérard est de retour, comme prévu, quinze jours plus tard. Il tient un sac transparent. Vide.' },
      { s: 'gerard', m: 'gene', t: 'Vous aviez dit d’apporter mes émotions. Enfin, c’est moi qui l’avais dit. Je n’ai pas su quoi mettre dedans.' },
    ],
    chaussettes: [
      { s: 'narr', t: 'Gérard est de retour. Il porte des chaussettes noires. Toutes identiques. On le devine à sa démarche : il en a encore trente-neuf paires à la maison.' },
      { s: 'gerard', m: 'triste', t: 'Les chaussettes, ce n’était pas ça. Sylvie a mis un post-it sur les quarante paires. Le même : « Parle-moi. »' },
    ],
    huissier: [
      { s: 'narr', t: 'Gérard est de retour. Il pose sur la table un procès-verbal de onze pages, agrafé.' },
      { s: 'gerard', m: 'gene', t: 'Mon beau-frère a facturé le constat. 180 euros. Sylvie a dit que pour ce prix-là, je pouvais revenir vous voir. Deux fois.' },
    ],
    gene: [
      { s: 'narr', t: 'Gérard est de retour. Il sent légèrement l’après-rasage. Il évite votre regard, et celui du bac à papier.' },
      { s: 'gerard', m: 'gene', t: 'On ne va pas reparler de la chemise près du bac jaune. Sylvie en parle déjà assez. Avec ses copines. Et le facteur.' },
    ],
    duel: [
      { s: 'narr', t: 'Gérard est de retour, les mains encore un peu grises de terre. Il a l’air d’un homme qui a perdu trois manches avec honneur.' },
      { s: 'gerard', m: 'rire', t: 'Fabrice m’a battu trois fois. Il m’appelle « champion », maintenant. Je crois que c’est ironique. Bref. On reprend ?' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un homme entre en serrant contre lui un sac de courses plié en huit. Il s’assoit tout au bord du fauteuil, comme s’il avait peur de l’abîmer.' },
        { s: 'gerard', m: 'gene', t: 'Bonjour docteur. Enfin, madame. Docteure ? Je ne sais jamais. Ma femme dit que je ne sais jamais rien.' },
        { s: 'gerard', m: 'triste', t: 'Voilà. Je vais aller droit au but, comme au contrôle technique : je crois que ma femme ne m’aime plus.' },
        { s: 'gerard', m: 'triste', t: 'Hier soir, elle m’a demandé de sortir les poubelles.' },
        { s: 'gerard', m: 'surpris', t: 'Et ce matin, il y avait un post-it sur mes chaussettes. Un post-it, docteure. SUR mes chaussettes.' },
      ],
      choices: [
        { t: 'Et vous, qu’avez-vous ressenti à ce moment-là ?', tag: 'empathie', fx: { confiance: 10, relation: 10, comprehension: 5 }, next: 'ressenti' },
        { t: 'Avez-vous envisagé de divorcer ?', tag: 'jugement', fx: { confiance: -15, bienEtre: -15, relation: -10 }, next: 'divorce' },
        { t: 'Vous savez, les poubelles sont parfois le début de beaucoup de choses.', tag: 'absurde', fx: { confiance: 5, patience: -3 }, next: 'symbole' },
        { t: 'Qu’est-ce qu’il y avait d’écrit, sur ce post-it ?', tag: 'curiosite', fx: { comprehension: 10, confiance: 5 }, next: 'postit' },
      ],
    },

    // ───────────── DISCUSSION ─────────────
    ressenti: {
      phase: 'discussion',
      fx: { clues: ['liste'] },
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Ce que j’ai ressenti ?' },
        { s: 'gerard', m: 'surpris', t: 'Personne ne m’a jamais demandé ça. Même pas l’urgentiste quand je me suis cassé le poignet sur la dépanneuse.' },
        { s: 'gerard', m: 'triste', t: 'J’ai ressenti… qu’elle avait une liste. Et que j’étais dessus. Entre « poubelles » et « détartrer la bouilloire ».' },
      ],
      choices: [
        { t: 'Vous vous sentez comme une tâche parmi d’autres.', tag: 'ecoute', fx: { relation: 10, comprehension: 10, bienEtre: 5, confiance: 5 }, next: 'reformulation' },
        { t: 'Depuis quand avez-vous cette impression ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'depuisquand' },
        { t: 'Proposez-lui de faire la liste ensemble !', tag: 'conseil', fx: { confiance: -5, patience: -2 }, next: 'liste_ensemble' },
        { t: '(Hocher la tête, en silence.)', tag: 'silence', fx: { relation: 5, confiance: 5 }, next: 'silence1' },
      ],
    },
    reformulation: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'surpris', t: 'Voilà. C’est exactement ça. Une tâche.' },
        { s: 'gerard', m: 'triste', t: 'Avant, à la maison, j’étais « Papa ». Maintenant, je suis « Poubelles ». Ça fait une sacrée rétrogradation.' },
      ],
      next: 'kevin',
    },
    depuisquand: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Depuis quand ? Je peux vous le dire au jour près. Le 2 septembre. Un samedi. Il pleuvait.' },
        { s: 'gerard', m: 'neutre', t: 'J’ai le kilométrage aussi, si ça vous intéresse. 412 kilomètres jusqu’à Lyon.' },
      ],
      next: 'kevin',
    },
    silence1: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Vous hochez la tête. Gérard attend. Vous ne dites rien. Gérard regarde la plante. La plante ne dit rien non plus.' },
        { s: 'gerard', m: 'gene', t: '…D’accord. Vous êtes forte, vous. Bon.' },
        { s: 'gerard', m: 'pensif', t: 'Je crois que tout a commencé quand le petit est parti.' },
      ],
      next: 'kevin',
    },
    liste_ensemble: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'rire', t: 'Ensemble ? Ha ! Elle a un tableur, docteure. Avec des couleurs.' },
        { s: 'gerard', m: 'triste', t: 'Je suis en orange. L’orange, c’est « à relancer ».' },
        { s: 'gerard', m: 'pensif', t: 'Avant, c’était Kévin qui était en orange. Mais Kévin est parti.' },
      ],
      next: 'kevin',
    },
    divorce: {
      phase: 'discussion',
      scene: 'shake',
      lines: [
        { s: 'gerard', m: 'panique', t: 'DIVORCER ? Pour des POUBELLES ?' },
        { s: 'gerard', m: 'panique', t: 'Attendez. Vous pensez que c’est si grave que ça ? Oh mon Dieu. Elle va garder le chien.' },
        { s: 'gerard', m: 'larmes', t: 'Elle garde toujours tout. Le chien, la télécommande, le dernier mot…' },
      ],
      choices: [
        { t: 'Pardon, je suis allée beaucoup trop vite. Racontez-moi ce qui vous inquiète.', tag: 'empathie', fx: { confiance: 10, relation: 5 }, next: 'rattrapage' },
        { t: 'Statistiquement, les poubelles sont la troisième cause de divorce en France.', tag: 'absurde', fx: { confiance: -10, bienEtre: -10, set: ['panique'] }, next: 'stats' },
        { t: 'Au-delà des poubelles, qu’est-ce qui vous fait dire qu’elle ne vous aime plus ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'depuisquand' },
      ],
    },
    rattrapage: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'gene', t: 'Ouf. Vous m’avez fait peur. J’ai cru que vous aviez vu quelque chose que je n’avais pas vu. Ça m’arrive souvent, ça.' },
        { s: 'gerard', m: 'pensif', t: 'Ce qui m’inquiète… c’est que depuis que le petit est parti, je ne sais plus trop ce que je fais là, à la maison.' },
      ],
      next: 'kevin',
    },
    stats: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'panique', t: 'La troisième ?! Et c’est quoi les deux premières ?' },
        { s: 'narr', t: 'Gérard sort un petit carnet à spirale et note fébrilement « 3. POUBELLES ».' },
        { s: 'gerard', m: 'colere', t: 'Je vais appeler mon beau-frère. Il est huissier. Il saura quoi faire. Il constate tout, lui.' },
      ],
      choices: [
        { t: 'Gérard. Je plaisantais. Respirez avec moi.', tag: 'empathie', fx: { confiance: 5, bienEtre: 10, patience: -3 }, next: 'respire' },
        { t: 'Et votre beau-frère, il sort les poubelles, lui ?', tag: 'absurde', fx: { comprehension: -5 }, next: 'huissier' },
      ],
    },
    respire: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Gérard inspire. Gérard expire. Gérard inspire encore, un peu trop, et tousse.' },
        { s: 'gerard', m: 'gene', t: 'Pardon. Je ne respire pas souvent exprès.' },
        { s: 'gerard', m: 'pensif', t: 'Vous savez, la vérité, c’est que tout a changé quand Kévin est parti.' },
      ],
      next: 'kevin',
    },
    huissier: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Non… Il a un concierge. Il a même un concierge pour ses émotions, je crois.' },
        { s: 'gerard', m: 'colere', t: 'Vous avez raison. C’est une question de principe. Je vais faire constater les poubelles par huissier. Comme ça, on aura une trace.' },
        { s: 'narr', t: 'Il se lève, vous serre la main avec gratitude et part d’un pas décidé. Vous n’avez pas tout à fait l’impression d’avoir aidé.' },
      ],
      ending: 'huissier',
    },
    symbole: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Le début de… beaucoup de choses ?' },
        { s: 'gerard', m: 'gene', t: 'Vous voulez dire comme dans les films ? Quand deux voisins se rencontrent en sortant leurs poubelles en même temps ?' },
        { s: 'gerard', m: 'gene', t: 'On se connaît depuis 1994, docteure. Elle sait déjà où sont les containers.' },
      ],
      choices: [
        { t: 'Je voulais dire : ce qu’on se dit à travers les petites choses du quotidien.', tag: 'ecoute', fx: { comprehension: 10, confiance: 5 }, next: 'petites_choses' },
        { t: 'Je parle de désir, Gérard. Du désir… et du tri sélectif.', tag: 'absurde', fx: { set: ['desir_tri'], bienEtre: -5 }, next: 'desir_tri' },
        { t: 'Racontez-moi : qui sortait les poubelles, avant ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'avant' },
      ],
    },
    desir_tri: {
      phase: 'discussion',
      scene: 'hearts',
      lines: [
        { s: 'gerard', m: 'gene', t: 'Le… désir ?' },
        { s: 'gerard', m: 'gene', t: 'Près du bac jaune ?' },
        { s: 'narr', t: 'Gérard devient de la couleur exacte d’un bac à verre. Il regarde la porte, puis vous, puis la porte.' },
      ],
      choices: [
        { t: 'Exactement. Le bac jaune, c’est le bac des possibles.', tag: 'absurde', fx: { confiance: -10 }, next: 'bac_possibles' },
        { t: 'Oublions le bac jaune. Qu’est-ce qui a changé chez vous, récemment ?', tag: 'curiosite', fx: { comprehension: 5, patience: -3 }, next: 'avant' },
      ],
    },
    bac_possibles: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'gene', t: 'Le bac… des possibles.' },
        { s: 'gerard', m: 'pensif', t: 'Je… je vais y réfléchir. Je vais y réfléchir très fort. Ce soir. Vers 20 h. C’est le jour de collecte.' },
        { s: 'narr', t: 'Il quitte le cabinet avec un regard nouveau, que vous préférez ne pas interpréter.' },
      ],
      ending: 'gene',
    },
    petites_choses: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Les petites choses… Oui. Ça, je connais. Au boulot, je regarde les petites choses. Les plaquettes, les rotules, les témoins qui clignotent.' },
        { s: 'gerard', m: 'triste', t: 'À la maison, le témoin qui clignote, c’est moi. Depuis que Kévin est parti.' },
      ],
      next: 'kevin',
    },
    avant: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'content', t: 'Avant ? C’était Kévin. Je lui donnais deux euros. Il négociait à trois. C’était notre moment.' },
        { s: 'gerard', m: 'triste', t: 'Maintenant il est à Lyon. Personne ne négocie plus rien avec moi.' },
      ],
      next: 'kevin',
    },
    postit: {
      phase: 'discussion',
      fx: { clues: ['postit'] },
      lines: [
        { s: 'narr', t: 'Gérard sort de son portefeuille un post-it soigneusement plastifié.' },
        { s: 'gerard', m: 'neutre', t: 'Je l’ai fait plastifier au tabac. Il y a écrit : « Chaussettes → panier. Merci ♥ ».' },
        { s: 'gerard', m: 'pensif', t: 'Un cœur, docteure. Un cœur au feutre. Avec une flèche AVANT. Je ne sais pas comment le lire. C’est un cœur passif-agressif ?' },
      ],
      choices: [
        { t: 'C’est quoi, un cœur passif-agressif, pour vous ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'coeur' },
        { t: 'Un cœur, c’est un cœur. Elle vous aime, Gérard. Affaire classée !', tag: 'conseil', fx: { confiance: -5, comprehension: -5, bienEtre: 5 }, next: 'affaire_classee' },
        { t: 'Vous l’avez fait plastifier. Il compte beaucoup pour vous.', tag: 'ecoute', fx: { relation: 10, bienEtre: 5 }, next: 'plastifie' },
      ],
    },
    coeur: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'C’est un cœur qui dit « je t’aime » mais qui pense « range tes chaussettes, espèce de mollusque ».' },
        { s: 'gerard', m: 'triste', t: 'Avant, ses cœurs, c’était juste des cœurs. Sur les mots dans le cartable de Kévin. Sur les listes de courses.' },
        { s: 'gerard', m: 'triste', t: 'Maintenant il n’y a plus de cartable.' },
      ],
      next: 'kevin',
    },
    plastifie: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'gene', t: 'Ben… oui. C’est le premier mot qu’elle m’écrit depuis… depuis le départ du petit, en fait.' },
        { s: 'gerard', m: 'surpris', t: 'Tiens. Je ne m’en étais pas rendu compte avant de le dire.' },
      ],
      next: 'kevin',
    },
    affaire_classee: {
      phase: 'discussion',
      lines: [
        { s: 'gerard', m: 'content', t: 'Ah. Bon. Ben, très bien alors. Merci docteure.' },
        { s: 'narr', t: 'Il se lève à moitié. Puis il se rassoit.' },
        { s: 'gerard', m: 'pensif', t: 'Mais alors pourquoi elle chante en rentrant le jeudi ? Elle ne chantait pas, avant. Elle ne chantait pas quand Kévin était là.' },
      ],
      next: 'jeudi',
    },

    // ───────────── EXPLORATION ─────────────
    kevin: {
      phase: 'exploration',
      fx: { clues: ['kevin'] },
      lines: [
        { s: 'gerard', m: 'neutre', t: 'Kévin, c’est notre fils. Vingt-trois ans. Il est parti s’installer à Lyon avec une fille qui fabrique du kombucha.' },
        { s: 'gerard', m: 'triste', t: 'Avant, il y avait toujours un truc à faire. L’emmener au foot. Réparer son scooter. Lui expliquer pourquoi on ne met pas une fourchette dans le micro-ondes. Trois fois.' },
        { s: 'gerard', m: 'pensif', t: 'Maintenant, je rentre, et… il n’y a plus rien à réparer.' },
      ],
      choices: [
        { t: 'La maison doit vous sembler bien calme.', tag: 'empathie', fx: { relation: 10, bienEtre: 5, confiance: 5 }, next: 'maison_calme' },
        { t: 'Et Sylvie, comment vit-elle ce départ ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'jeudi' },
        { t: 'Le kombucha. Creusons le kombucha.', tag: 'absurde', fx: { patience: -4 }, next: 'kombucha' },
      ],
    },
    kombucha: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Le kombucha ? C’est du thé qu’on laisse traîner jusqu’à ce qu’il tourne.' },
        { s: 'gerard', m: 'triste', t: 'Il paraît que c’est très bon pour la santé, à condition d’oublier ce que c’est.' },
        { s: 'gerard', m: 'pensif', t: '…Comme mon mariage, en fait. Je ne sais pas pourquoi j’ai dit ça.' },
      ],
      choices: [
        { t: 'Vous ne savez pas pourquoi, mais vous l’avez dit.', tag: 'ecoute', fx: { comprehension: 10, relation: 5 }, next: 'maison_calme' },
        { t: 'Et Sylvie, elle aime le kombucha ?', tag: 'curiosite', fx: { comprehension: 5 }, next: 'jeudi' },
      ],
    },
    maison_calme: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'triste', t: 'Calme ? C’est un cimetière. Un cimetière avec un lave-vaisselle.' },
        { s: 'gerard', m: 'pensif', t: 'Je rentre du boulot, je tourne en rond. J’ai démonté la tondeuse trois fois. Elle marchait très bien.' },
        { s: 'gerard', m: 'neutre', t: 'Sylvie, elle, elle a trouvé un truc. La poterie. Le jeudi soir.' },
      ],
      choices: [
        { t: 'Vous avez démonté trois fois une tondeuse qui marchait.', tag: 'ecoute', fx: { relation: 10, comprehension: 15, confiance: 10 }, next: 'tondeuse' },
        { t: 'Parlez-moi de cette poterie.', tag: 'curiosite', fx: { comprehension: 5 }, next: 'jeudi' },
        { t: 'Il faudrait vous trouver un loisir, vous aussi !', tag: 'conseil', fx: { confiance: -5, bienEtre: -5 }, next: 'loisir' },
      ],
    },
    tondeuse: {
      phase: 'exploration',
      fx: { clues: ['utile'] },
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Oui. Dit comme ça, c’est… bizarre.' },
        { s: 'narr', t: 'Un long silence. Dehors, quelqu’un passe avec une tondeuse. Gérard tressaille.' },
        { s: 'gerard', m: 'triste', t: 'Je crois que j’avais besoin qu’elle ait besoin de moi. La tondeuse.' },
        { s: 'gerard', m: 'larmes', t: '…Et Sylvie aussi, peut-être.' },
      ],
      next: 'jeudi',
    },
    loisir: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'neutre', t: 'Un loisir. J’ai essayé le sudoku. J’ai fini le carnet en une nuit.' },
        { s: 'gerard', m: 'triste', t: 'Et après ? Après j’étais tout seul avec un carnet fini. Il n’y a rien de plus triste qu’un carnet de sudoku fini.' },
        { s: 'gerard', m: 'pensif', t: 'Sylvie, elle a trouvé la poterie. Le jeudi.' },
      ],
      next: 'jeudi',
    },
    jeudi: {
      phase: 'exploration',
      fx: { clues: ['poterie'] },
      lines: [
        { s: 'gerard', m: 'neutre', t: 'Le jeudi soir, elle fait de la poterie. Avec un certain Fabrice.' },
        { s: 'gerard', m: 'pensif', t: 'Elle rentre, elle chante. Elle sent la terre glaise. Elle m’a fait un cendrier.' },
        { s: 'gerard', m: 'surpris', t: 'On ne fume pas, docteure. Ni elle ni moi. Pourquoi un cendrier ?' },
      ],
      choices: [
        { t: 'Fabrice ?', tag: 'curiosite', fx: { set: ['fabrice'] }, next: 'fabrice' },
        { t: 'Elle rentre heureuse… et vous, vous êtes resté à la maison.', tag: 'empathie', fx: { relation: 10, comprehension: 10 }, next: 'peur' },
        { t: 'Vous pourriez être content pour elle, quand même.', tag: 'jugement', fx: { confiance: -10, relation: -5 }, next: 'content_pour_elle' },
        { t: 'Ce n’est peut-être pas un cendrier.', tag: 'absurde', fx: { comprehension: 5, bienEtre: 5 }, next: 'pas_cendrier' },
      ],
    },
    pas_cendrier: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Pas un cendrier ?' },
        { s: 'gerard', m: 'surpris', t: 'Attendez. C’est creux, c’est rond, c’est un peu de travers… Elle m’a dit « c’est pour toi, pour poser tes affaires ».' },
        { s: 'gerard', m: 'larmes', t: 'C’est un vide-poche. Elle m’a fait un vide-poche. Pour que je pose mes affaires. À la maison. Avec elle.' },
        { s: 'gerard', m: 'triste', t: 'Et moi je l’ai mis au garage parce que je croyais que c’était un cendrier.' },
      ],
      fx: { comprehension: 10, set: ['vide_poche'] },
      next: 'peur',
    },
    fabrice: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'colere', t: 'Le prof. Il a une queue de cheval. Et un tablier en lin.' },
        { s: 'gerard', m: 'colere', t: 'Qui porte du lin, docteure ? Les gens qui ont des choses à cacher. Le lin, ça se froisse, c’est fait exprès, pour qu’on ne voie pas les vrais plis.' },
      ],
      choices: [
        { t: 'Fabrice a l’air de beaucoup vous occuper.', tag: 'ecoute', fx: { comprehension: 10, relation: 5 }, next: 'fabrice_vrai' },
        { t: 'Le lin. C’est un signal clair.', tag: 'absurde', fx: { set: ['duel'], bienEtre: -5 }, next: 'lin' },
        { t: 'Vous pensez que Sylvie vous trompe ?', tag: 'direct', fx: { comprehension: 5, confiance: -5 }, next: 'fabrice_vrai' },
      ],
    },
    lin: {
      phase: 'exploration',
      scene: 'flash',
      lines: [
        { s: 'gerard', m: 'colere', t: 'JE LE SAVAIS.' },
        { s: 'narr', t: 'Gérard se lève, se rassoit, se relève. Il retrousse ses manches. Il les déroule. Il les retrousse encore.' },
        { s: 'gerard', m: 'colere', t: 'Le lin. Je le savais depuis le début.' },
      ],
      choices: [
        { t: 'Gérard, je plaisantais. Asseyez-vous.', tag: 'empathie', fx: { confiance: 5, patience: -3 }, next: 'fabrice_vrai' },
        { t: 'Allez voir ce Fabrice. Réglez ça d’homme à homme.', tag: 'conseil', fx: { bienEtre: -10 }, next: 'duel' },
      ],
    },
    duel: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'colere', t: 'D’homme à homme. Oui. Jeudi. Au tour de potier.' },
        { s: 'narr', t: 'Il est parti avant que vous ayez pu préciser ce que vous vouliez dire. Vous l’avez entendu dans l’escalier marmonner « on va voir qui centre le mieux ».' },
      ],
      ending: 'duel',
    },
    fabrice_vrai: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'pensif', t: '…Non. Non, je ne crois pas qu’elle me trompe. Fabrice a soixante-dix ans et il appelle tout le monde « mon petit oiseau ».' },
        { s: 'gerard', m: 'triste', t: 'Ce n’est pas Fabrice, le problème. C’est qu’elle a l’air heureuse. Sans moi.' },
      ],
      fx: { comprehension: 10 },
      next: 'peur',
    },
    content_pour_elle: {
      phase: 'exploration',
      lines: [
        { s: 'gerard', m: 'colere', t: 'Mais je SUIS content ! Je suis TRÈS content ! Regardez comme je suis content !' },
        { s: 'narr', t: 'Gérard affiche un sourire qui ferait peur à un dentiste.' },
      ],
      choices: [
        { t: 'Pardon. Ce n’était pas juste de ma part.', tag: 'empathie', fx: { confiance: 10, relation: 5 }, next: 'peur' },
        { t: 'Vous n’avez pas l’air content du tout.', tag: 'direct', fx: { comprehension: 10 }, next: 'peur' },
      ],
    },

    // ───────────── CONCLUSION ─────────────
    peur: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'triste', t: 'Vous savez ce qui me fait peur ?' },
        { s: 'gerard', m: 'larmes', t: 'C’est qu’un jour elle se rende compte qu’elle n’a plus besoin de moi. Les poubelles, c’est… c’est la dernière chose que je fais bien.' },
      ],
      choices: [
        { t: '(Laisser le silence s’installer. Tendre la boîte de mouchoirs.)', tag: 'silence', fx: { relation: 15, bienEtre: 10, confiance: 5 }, next: 'mouchoirs' },
        { t: 'Est-ce que Sylvie sait que vous avez peur de ça ?', tag: 'curiosite', fx: { comprehension: 15, confiance: 5, set: ['question_sylvie'] }, next: 'sylvie_sait' },
        { t: 'Il faut lui dire, Gérard. Ce soir. Avec des fleurs.', tag: 'conseil', fx: { confiance: -5 }, next: 'fleurs' },
      ],
    },
    mouchoirs: {
      phase: 'conclusion',
      lines: [
        { s: 'narr', t: 'Gérard prend un mouchoir. Puis un deuxième. Puis il plie le deuxième en quatre et le range dans sa poche, « pour plus tard ».' },
        { s: 'gerard', m: 'triste', t: 'Ça fait du bien, de ne rien dire. Avec quelqu’un.' },
        { s: 'gerard', m: 'pensif', t: 'Avec Sylvie, on ne dit rien non plus, mais pas comme ça. C’est un rien… chacun dans sa pièce.' },
      ],
      fx: { clues: ['peur'] },
      next: 'conclusion',
    },
    sylvie_sait: {
      phase: 'conclusion',
      fx: { clues: ['peur'] },
      lines: [
        { s: 'gerard', m: 'surpris', t: 'Si elle sait ? Mais… non. Bien sûr que non. Je ne lui ai jamais dit.' },
        { s: 'gerard', m: 'pensif', t: 'Je ne me l’étais jamais dit à moi non plus, en fait. C’est vous qui m’avez fait dire ça. Vous êtes douée, hein.' },
      ],
      next: 'conclusion',
    },
    fleurs: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'panique', t: 'Des fleurs ? Elle va croire que j’ai fait une bêtise.' },
        { s: 'gerard', m: 'gene', t: 'La dernière fois que je lui ai offert des fleurs, j’avais reculé dans le portail. Et la fois d’avant, dans le même portail.' },
      ],
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      minutes: 4,
      lines: [
        { s: 'narr', t: 'La séance touche à sa fin. Gérard regarde son sac de courses plié en huit comme s’il contenait la réponse.' },
        { s: 'gerard', m: 'neutre', t: 'Alors, docteure ? Qu’est-ce que je fais, moi, en rentrant ?' },
      ],
      choices: [
        { t: 'Et si, ce soir, vous lui disiez simplement ce que vous venez de me dire ?', tag: 'ecoute', next: 'fin_dire' },
        { t: 'Et si vous l’accompagniez à la poterie, un jeudi ?', tag: 'conseil', next: 'fin_poterie' },
        { t: 'Rangez vos chaussettes, Gérard. Tout part de là.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_chaussettes' },
        { t: 'Le vide-poche. Sortez-le du garage.', tag: 'ecoute', if: { flag: 'vide_poche' }, fx: { relation: 10 }, next: 'fin_dire' },
      ],
    },
    fin_dire: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'confiance', min: 50 }, { gauge: 'comprehension', min: 50 }] }, next: 'fin_vase' }],
      else: 'fin_tri',
    },
    fin_poterie: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { gauge: 'relation', min: 55 }, next: 'fin_vase' }, { if: { flag: 'duel' }, next: 'duel' }],
      else: 'fin_tri',
    },
    fin_vase: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Lui dire que j’ai peur qu’elle n’ait plus besoin de moi.' },
        { s: 'gerard', m: 'content', t: 'C’est fou. Je suis venu pour des poubelles, et je repars avec… avec un truc beaucoup plus lourd. Mais qui fait moins mal au dos.' },
        { s: 'gerard', m: 'rire', t: 'Merci, docteure. Enfin, madame. Enfin… merci.' },
      ],
      ending: 'vase',
    },
    fin_tri: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'pensif', t: 'Hmm. Oui. Je vois l’idée. Je crois. En gros.' },
        { s: 'gerard', m: 'content', t: 'Je vais lui parler. Je vais trouver les mots. Des mots que je connais bien.' },
      ],
      ending: 'tri',
    },
    fin_chaussettes: {
      phase: 'conclusion',
      lines: [
        { s: 'gerard', m: 'surpris', t: 'Les chaussettes. Évidemment. Les chaussettes.' },
        { s: 'gerard', m: 'content', t: 'C’est tellement simple. Pourquoi je n’y ai pas pensé ? Merci docteure, vous m’avez ouvert les yeux.' },
      ],
      ending: 'chaussettes',
    },
  },
  endings: {
    vase: {
      title: 'Le vase de la réconciliation',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le soir même, Gérard a sorti les poubelles sans qu’on le lui demande. Puis il est rentré, il s’est assis dans la cuisine, et il a dit à Sylvie qu’il avait peur de ne plus servir à rien.',
        'Sylvie a posé son tablier plein de terre. Elle lui a dit que le vide-poche, c’était pour qu’il ait « une place à lui, dans l’entrée, à côté de la sienne ».',
        'Jeudi, ils sont allés à la poterie ensemble. Gérard a fabriqué un bol. Fabrice l’a appelé « mon petit oiseau ». Gérard a trouvé ça étonnamment agréable.',
      ],
      diagnosis: 'Syndrome du nid vide avec fixation transitoire sur les déchets ménagers. Pronostic : excellent. Le couple a un nouveau projet commun : un service à vaisselle entièrement de travers.',
      invoice: 'Réglé par chèque. Gérard a joint un post-it : « Merci ♥ ». Le cœur n’est pas passif-agressif.',
      reward: { icon: '🏺', name: 'Le « cendrier » de Sylvie', desc: 'C’est un vide-poche. Il y a une empreinte de pouce de Gérard dedans.' },
    },
    tri: {
      title: 'Le tri sélectif des émotions',
      kind: 'progres',
      stars: 2,
      text: [
        'Gérard est rentré et a annoncé solennellement à Sylvie qu’il aimerait « qu’on trie nos émotions ensemble, comme les déchets : le recyclable d’un côté, le reste de l’autre ».',
        'Sylvie n’a pas tout compris. Mais elle a vu qu’il essayait. Elle l’a pris dans ses bras au-dessus du bac jaune.',
        'Il reviendra dans quinze jours. Il a déjà pris rendez-vous. Il a demandé s’il devait « apporter ses émotions dans un sac transparent ».',
      ],
      diagnosis: 'Prise de conscience partielle, métaphores encore très orientées gestion des déchets. On avance, un bac à la fois.',
      invoice: 'Réglé en espèces. Pièces de deux euros. Beaucoup de pièces de deux euros.',
      reward: { icon: '♻️', name: 'Le bac jaune émotionnel', desc: 'Un mini-bac de tri, offert par Gérard « pour vos patients qui débordent ».' },
    },
    chaussettes: {
      title: 'L’homme aux quarante paires',
      kind: 'rate',
      stars: 0,
      text: [
        'Gérard est reparti convaincu que tout venait des chaussettes. Il en a acheté quarante paires identiques, noires, pour ne plus jamais en dépareiller une seule.',
        'Sylvie a trouvé les quarante paires parfaitement rangées par ordre de… rien, elles sont toutes pareilles.',
        'Elle lui a demandé si ça allait. Il a répondu « Impeccable. Plus de post-it. ». Il n’y a effectivement plus eu de post-it. Ni grand-chose d’autre.',
      ],
      diagnosis: 'Problème déplacé sur un objet textile. Le vrai sujet est reparti avec lui, bien plié, dans un sac de courses.',
      invoice: 'Réglé en carte bleue. Il a demandé une facture « pour les impôts, rubrique chaussettes ».',
      reward: { icon: '🧦', name: 'Une chaussette noire', desc: 'Identique aux 39 autres. Gérard l’a oubliée en partant. Ou pas.' },
    },
    huissier: {
      title: 'Constat d’huissier conjugal',
      kind: 'rate',
      stars: 0,
      text: [
        'Le lendemain, le beau-frère de Gérard s’est présenté à 7 h 30 pour constater officiellement l’état des poubelles du foyer.',
        'Le procès-verbal fait onze pages. Sylvie l’a lu en entier. Elle a dit : « C’est la première fois que tu t’intéresses autant à ce qui se passe dans cette maison. »',
        'Ce n’était pas un compliment. Gérard l’a encadré quand même.',
      ],
      diagnosis: 'Escalade juridique d’un conflit ménager. Recommandation : ne JAMAIS citer de statistiques inventées à un patient qui a un huissier dans la famille.',
      invoice: 'Gérard a réglé la séance. L’huissier, lui, vous a envoyé sa note d’honoraires.',
      reward: { icon: '📜', name: 'Le procès-verbal', desc: 'Onze pages. Page 7 : « présence d’un trognon de pomme, orientation nord-nord-est ».' },
    },
    gene: {
      title: 'Le bac des possibles',
      kind: 'gene',
      stars: 1,
      text: [
        'Ce soir-là, à 20 h, Gérard a sorti les poubelles. En chemise. Avec de l’après-rasage. Il a attendu Sylvie près du bac jaune pendant quarante minutes.',
        'Sylvie est sortie, l’a regardé, a regardé le bac jaune, et lui a demandé s’il avait de la fièvre.',
        'Ils en ont ri toute la soirée. Gérard ne sait toujours pas si c’était une réussite. Vous non plus.',
      ],
      diagnosis: 'Interprétation littérale d’une intervention métaphorique. Effet secondaire inattendu : le couple a ri ensemble pour la première fois depuis septembre.',
      invoice: 'Réglé. Gérard a laissé un petit mot : « Merci pour le bac. Je ne dirai rien. »',
      reward: { icon: '🟨', name: 'Le bac des possibles', desc: 'Un bac jaune miniature. Vous n’osez pas le mettre trop en évidence.' },
    },
    duel: {
      title: 'Le duel au tour de potier',
      kind: 'inattendu',
      stars: 1,
      text: [
        'Jeudi soir, Gérard a débarqué au cours de poterie et a défié Fabrice « en un contre un, au tour, trois manches ».',
        'Fabrice, 70 ans, a accepté avec ravissement. Gérard a perdu les trois manches. Il a produit trois objets que personne n’a pu identifier.',
        'Mais il est revenu le jeudi suivant. Et celui d’après. Sylvie dit qu’il est « doué pour les cendriers ».',
      ],
      diagnosis: 'Rivalité imaginaire sublimée en activité céramique. Le résultat est bon, le chemin était catastrophique.',
      invoice: 'Gérard vous a payé avec un bon pour un cours d’essai de poterie.',
      reward: { icon: '🥣', name: 'L’objet non identifié', desc: 'Manche n°2 du duel. Selon Gérard, « un bol qui a vécu ».' },
    },
  },
}
