import type { Patient } from '../../engine/types'

/**
 * THIBAULT — Le perfectionniste
 * Ce qu'il dit : il veut des « vacances productives ». Il a un tableau de KPI pour la plage
 * (pages lues, kilomètres nagés, couchers de soleil photographiés). Il veut que la psy l'aide à
 * « optimiser sa récupération ».
 * Ce qui se passe vraiment : son père, chef d'entreprise, ne l'a jamais félicité sans ajouter « mais ».
 * Se reposer, c'est être paresseux, donc décevoir. Il a fait un malaise au bureau le mois dernier
 * (« un petit coup de fatigue »). Il ne sait pas se reposer sans se noter.
 *
 * Mécanique propre : il propose sans arrêt des tableaux. Si on rentre dans son jeu (conseils, KPI),
 * il est ravi mais rien ne bouge. Il faut toucher le « mais » du père, doucement.
 */
export const thibault: Patient = {
  id: 'thibault',
  name: 'Thibault Lancelin',
  age: '38 ans',
  job: 'Directeur de la performance opérationnelle',
  archetype: 'Le perfectionniste',
  motif: '« Veut des vacances productives. A un tableau de KPI pour la plage. » (A demandé si la séance pouvait être « réduite à 35 minutes, pour gagner en efficience ».)',
  difficulty: 2,
  file: [
    'Part en vacances à Biarritz dans dix jours. Ses premières en quatre ans.',
    'Malaise au bureau il y a un mois. « Rien. Hypoglycémie. J’avais sauté trois repas, c’est tout. »',
    'A envoyé avant la séance un PDF de huit pages : « Objectifs de la séance et indicateurs de succès ».',
  ],
  characters: {
    thibault: {
      name: 'Thibault',
      color: '#2F6690',
      look: {
        skin: '#F1CFB4',
        hair: '#4A3A2A',
        hairStyle: 'court',
        outfit: '#2B3A55',
        outfit2: '#FFFFFF',
        accessories: ['cravate', 'lunettes', 'stylo'],
        build: 'moyen',
      },
    },
  },
  decor: { time: 'matin', accent: '#2F6690', seat: 'fauteuil', props: ['chronometre', 'agenda'] },
  startGauges: { confiance: 30, bienEtre: 25, relation: 25 },
  clues: {
    kpi: 'Le tableau « Vacances Biarritz » : 14 indicateurs, dont « couchers de soleil photographiés (cible : 10) ».',
    malaise: 'Il a fait un malaise au bureau. Il le minimise : « hypoglycémie ».',
    mais: 'Son père l’a toujours félicité avec un « mais ». « Très bien, mais. »',
    paresse: 'Pour lui, se reposer, c’est être paresseux. Et être paresseux, c’est décevoir.',
    plaisir: 'Il ne sait plus ce qu’il aime faire. Il sait seulement ce qu’il fait bien.',
  },
  retour: {
    '*': [
      { s: 'narr', t: 'Thibault est de retour. Il a mis à jour son PDF. Version 2. Il a ajouté une ligne : « Indicateur : bien-être (à définir) ».' },
    ],
    chaise: [
      { s: 'narr', t: 'Thibault est de retour, bronzé. Il vous montre une seule photo de Biarritz : une chaise longue vide, face à la mer. « La mienne. J’y suis resté quatre heures. Sans rien noter. »' },
    ],
    pere: [
      { s: 'narr', t: 'Thibault est de retour. Il a appelé son père. Il vous raconte que son père a dit « bravo ». Puis un silence. Puis il n’a pas dit « mais ». Thibault en parle comme d’un phénomène astronomique.' },
    ],
    kpi_doux: [
      { s: 'narr', t: 'Thibault est de retour. Son tableau de KPI a désormais une seule colonne : « Est-ce que j’ai passé un bon moment ? (oui/non) ». Il a eu sept oui. Il est très fier. Il a encore du chemin.' },
    ],
    optimise: [
      { s: 'narr', t: 'Thibault est de retour. Il a atteint 14 indicateurs sur 14 à Biarritz. Il a les yeux cernés d’un homme qui a nagé 42 km en une semaine. Il vous demande s’il est normal d’être plus fatigué qu’avant de partir.' },
    ],
    burnout: [
      { s: 'narr', t: 'Thibault est de retour. Il a une attelle au poignet et un arrêt de travail de trois semaines. Il n’a pas apporté de PDF. C’est inquiétant, et peut-être bon signe.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un homme en costume entre à l’heure pile, lance un chronomètre sur sa montre, et s’assoit. Il pose une tablette sur ses genoux, ouverte sur un tableau coloré.' },
        { s: 'thibault', m: 'content', t: 'Bonjour. J’ai envoyé un PDF, vous l’avez lu ? Non ? Pas grave, je vous fais la synthèse. Trois bullet points.' },
        { s: 'thibault', m: 'neutre', t: 'Un : je pars à Biarritz dans dix jours. Deux : je veux que ces vacances soient productives. Trois : j’ai besoin d’un regard expert pour optimiser ma récupération.' },
        { s: 'thibault', m: 'content', t: 'J’ai déjà un tableau. Quatorze indicateurs. Regardez : kilomètres nagés, pages lues, couchers de soleil photographiés. Cible : dix.' },
      ],
      fx: { clues: ['kpi'] },
      choices: [
        { t: 'Dix couchers de soleil. Et si vous en ratez un, qu’est-ce qui se passe ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5 }, next: 'rater' },
        { t: 'Très bon tableau. Je suggérerais d’ajouter un indicateur de sommeil.', tag: 'conseil', fx: { confiance: 10, comprehension: -5, set: ['jeu_kpi'] }, next: 'jeu_kpi' },
        { t: 'Vous avez lancé un chronomètre en arrivant. Vous chronométrez tout ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: 5 }, next: 'chrono' },
        { t: 'Ce sont vos premières vacances depuis quand ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'quatre_ans' },
      ],
    },

    // ───────── DISCUSSION ─────────
    jeu_kpi: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'rire', t: 'Excellent ! Un indicateur de sommeil ! Cible : 8 heures. Je vais l’intégrer avec une pondération à 15 %.' },
        { s: 'narr', t: 'Il tape frénétiquement sur sa tablette. Il a l’air ravi. C’est la première fois qu’il vous regarde avec respect. Vous vous sentez un peu sale.' },
        { s: 'thibault', m: 'content', t: 'Et pour la sieste ? Plutôt 20 minutes ou 26 ? J’ai lu une étude sur les cycles.' },
      ],
      choices: [
        { t: 'Thibault, pourquoi des vacances doivent-elles être productives ?', tag: 'direct', fx: { comprehension: 15, confiance: -5 }, next: 'pourquoi' },
        { t: '26 minutes. Et ajoutez un indicateur « glaces mangées ».', tag: 'absurde', fx: { bienEtre: 5, comprehension: -10 }, next: 'fin_optimise' },
      ],
    },
    chrono: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'surpris', t: 'Le chronomètre ? Ah. Oui. Réflexe. Je mesure tout. Mes trajets, mes réunions, mes douches. Quatre minutes trente, la douche. Record : trois minutes dix.' },
        { s: 'thibault', m: 'gene', t: 'Ça me rassure. Si je mesure, je sais si j’ai bien fait.' },
      ],
      choices: [
        { t: '« Si j’ai bien fait. » Bien fait aux yeux de qui ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5 }, next: 'pourquoi' },
        { t: 'Vous pouvez l’arrêter, ici. Le chronomètre. Rien n’est noté.', tag: 'empathie', fx: { relation: 10, bienEtre: 10, set: ['chrono_off'] }, next: 'chrono_off' },
      ],
    },
    chrono_off: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Il regarde sa montre. Son pouce hésite au-dessus du bouton. Il appuie. Le chronomètre s’arrête à 6 min 42.' },
        { s: 'thibault', m: 'panique', t: 'C’est très désagréable. Je ne sais plus combien de temps il reste. Comment vous faites, vous, pour vivre comme ça ?' },
        { s: 'thibault', m: 'pensif', t: 'Pardon. C’est que… le dernier moment où je n’ai rien mesuré, je me suis retrouvé par terre, dans l’open space.' },
      ],
      fx: { clues: ['malaise'] },
      next: 'malaise',
    },
    rater: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'surpris', t: 'Si j’en rate un ? Eh bien… je serai à 90 %. Ce n’est pas catastrophique. Enfin, si. Un peu. C’est un échec de 10 %.' },
        { s: 'thibault', m: 'gene', t: 'Je sais que c’est absurde, un coucher de soleil. Mais si je ne le note pas, j’ai l’impression d’avoir perdu ma journée. D’avoir été… paresseux.' },
      ],
      fx: { clues: ['paresse'] },
      choices: [
        { t: 'Paresseux. C’est un mot que vous avez entendu souvent ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5 }, next: 'pere' },
        { t: 'Ça fait combien de temps que vous ne vous êtes pas reposé, vraiment ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'quatre_ans' },
      ],
    },
    quatre_ans: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Quatre ans. Les dernières, c’était le mariage de ma sœur. J’ai travaillé dans la voiture, à l’aller et au retour. Et pendant le vin d’honneur, un peu.' },
        { s: 'thibault', m: 'neutre', t: 'Et là, j’y vais parce que le médecin du travail a insisté. Après le… petit incident.' },
      ],
      choices: [
        { t: 'Le petit incident ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'malaise' },
        { t: 'Le médecin a insisté. Et vous, vous en avez envie, de ces vacances ?', tag: 'curiosite', fx: { comprehension: 10, relation: 10 }, next: 'envie' },
      ],
    },
    pourquoi: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'surpris', t: 'Pourquoi ? Mais… parce que sinon, à quoi bon ? Une semaine sans résultat, c’est une semaine perdue. Mon père dit toujours…' },
        { s: 'narr', t: 'Il s’arrête au milieu de sa phrase. Il fronce les sourcils, comme quelqu’un qui vient d’entendre une voix dans la pièce.' },
      ],
      fx: { clues: ['paresse'] },
      choices: [
        { t: 'Votre père dit toujours… ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'pere' },
        { t: 'On s’éloigne. Revenons à vos indicateurs.', tag: 'conseil', fx: { comprehension: -10 }, next: 'jeu_kpi2' },
      ],
    },
    jeu_kpi2: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'content', t: 'Oui ! Revenons-y ! J’ai prévu un rapport hebdomadaire de vacances. Avec une courbe. Je pourrai vous l’envoyer.' },
      ],
      next: 'fin_optimise',
    },

    // ───────── EXPLORATION ─────────
    malaise: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'gene', t: 'Un mardi. 15 h 20. J’étais en réunion debout, on fait des réunions debout, c’est plus efficient. Et puis le sol est monté. Je me suis réveillé avec un stagiaire qui me tenait les pieds en l’air.' },
        { s: 'thibault', m: 'neutre', t: 'Hypoglycémie. J’avais sauté trois repas. C’est tout. Ce n’est pas un sujet.' },
      ],
      fx: { clues: ['malaise'] },
      choices: [
        { t: 'Trois repas sautés, quatre ans sans vacances, et un malaise. Ça a l’air d’un sujet.', tag: 'direct', fx: { comprehension: 15, confiance: 5 }, next: 'pere' },
        { t: 'Vous avez eu peur ?', tag: 'empathie', fx: { relation: 15, bienEtre: 5 }, next: 'peur' },
      ],
    },
    peur: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Peur ? …Oui. Pas de tomber. D’être vu par terre. Que tout l’étage me voie… inefficace.' },
        { s: 'thibault', m: 'triste', t: 'J’ai appelé mon père, le soir. Il a dit : « Bon, tant que tu n’as pas raté ta présentation. » Je l’avais ratée. Je ne lui ai pas dit.' },
      ],
      fx: { relation: 5 },
      next: 'pere',
    },
    envie: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Envie… Je ne sais pas. Je ne sais même pas ce que j’aime faire. Je sais ce que je fais bien. Ce n’est pas pareil, hein ?' },
        { s: 'thibault', m: 'triste', t: 'Enfant, j’adorais faire des châteaux de sable. Des énormes. Mon père passait, il disait « Très bien. Mais la marée va tout emporter. »' },
      ],
      fx: { clues: ['plaisir', 'mais'] },
      next: 'pere',
    },
    pere: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'neutre', t: 'Mon père a monté son entreprise de menuiserie industrielle à 24 ans. Quarante salariés. Il n’a jamais pris un jour de congé. Il en est très fier.' },
        { s: 'thibault', m: 'triste', t: 'Quand j’ai eu mon bac avec mention, il a dit « Très bien. Mais Très Bien, ce n’est pas Félicitations du jury. » Quand j’ai eu mon poste : « Très bien. Mais tu n’es pas encore directeur général. »' },
        { s: 'thibault', m: 'pensif', t: '« Très bien, mais. » Toute ma vie. J’ai fini par l’entendre même quand il n’est pas là. Surtout quand il n’est pas là.' },
      ],
      fx: { clues: ['mais'] },
      choices: [
        { t: 'Et votre tableau de KPI, c’est pour devancer le « mais » ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['devancer'] }, next: 'devancer' },
        { t: 'Ça a dû être épuisant, de ne jamais entendre « bravo » tout court.', tag: 'empathie', fx: { relation: 15, bienEtre: 10, set: ['bravo'] }, next: 'bravo' },
        { t: 'Votre père était sûrement fier de vous, à sa manière.', tag: 'conseil', fx: { confiance: -10, comprehension: -5 }, next: 'defense' },
      ],
    },
    defense: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'colere', t: 'À sa manière. Oui. Tout le monde dit ça. « À sa manière. » Sa manière, c’est le « mais ».' },
        { s: 'thibault', m: 'neutre', t: 'Bon. Ce n’est pas grave. On parlait des vacances.' },
      ],
      next: 'biarritz',
    },
    devancer: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'surpris', t: 'Devancer le « mais »… Si j’atteins tout, il n’y a plus de « mais » possible. Quatorze sur quatorze, il n’y a rien à redire.' },
        { s: 'thibault', m: 'triste', t: 'Sauf qu’à quatorze sur quatorze, je fixe quinze indicateurs. Il y a toujours un « mais ». C’est moi qui l’écris, maintenant.' },
      ],
      fx: { comprehension: 10 },
      next: 'biarritz',
    },
    bravo: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'larmes', t: 'Bravo tout court. Je ne crois pas l’avoir jamais entendu. Même pas de moi.' },
        { s: 'narr', t: 'Il retire ses lunettes, les essuie longuement, alors qu’elles sont propres. Sa tablette s’est mise en veille. Il ne la rallume pas.' },
      ],
      fx: { bienEtre: 10 },
      next: 'biarritz',
    },
    biarritz: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Bon. Biarritz. Dix jours. Je suis censé y aller pour me reposer, et je ne sais pas faire ça. Ce n’est pas dans mes compétences.' },
        { s: 'thibault', m: 'neutre', t: 'Qu’est-ce que vous me recommandez ? Et ne me dites pas « rien ». « Rien », je ne sais pas le mesurer.' },
      ],
      choices: [
        { t: 'Un seul indicateur : faire un château de sable énorme. Et laisser la marée l’emporter.', tag: 'ecoute', next: 'fin_chaise_branche' },
        { t: 'Avant de partir, appelez votre père. Dites-lui que vous partez, et que vous ne lui ferez pas de rapport.', tag: 'direct', next: 'fin_pere_branche' },
        { t: 'Gardez le tableau, mais une seule colonne : « Est-ce que j’ai passé un bon moment ? »', tag: 'conseil', next: 'fin_kpi_doux' },
        { t: 'Vous pourriez vous fixer comme objectif de vous reposer à 100 %.', tag: 'absurde', fx: { comprehension: -10 }, next: 'fin_optimise' },
      ],
    },
    fin_chaise_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ any: [{ flag: 'bravo' }, { flag: 'devancer' }] }, { gauge: 'comprehension', min: 40 }] }, next: 'fin_chaise' }],
      else: 'fin_kpi_doux',
    },
    fin_pere_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'relation', min: 50 }, { gauge: 'confiance', min: 30 }] }, next: 'fin_pere' }],
      else: 'fin_burnout',
    },
    fin_chaise: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'thibault', m: 'surpris', t: 'Un château de sable. Et laisser la marée l’emporter. Volontairement.' },
        { s: 'thibault', m: 'rire', t: 'C’est la chose la plus improductive qu’on m’ait jamais proposée. J’adore. Enfin… je crois que j’adore. Je vous dirai.' },
        { s: 'narr', t: 'En partant, il oublie de relancer son chronomètre. Vous le remarquez. Lui, non.' },
      ],
      ending: 'chaise',
    },
    fin_pere: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'panique', t: 'L’appeler. Lui dire que je pars. Sans rapport. Sans indicateurs. Sans… présentation.' },
        { s: 'thibault', m: 'pensif', t: 'Il va dire « mais ». Je le sais. Et cette fois… je crois que je pourrai l’entendre sans le croire. Peut-être.' },
      ],
      ending: 'pere',
    },
    fin_kpi_doux: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Une seule colonne. « Est-ce que j’ai passé un bon moment ? » Oui ou non. C’est binaire. Ça, je sais faire.' },
        { s: 'thibault', m: 'content', t: 'Je vais quand même faire un graphique. Petit. Discret.' },
      ],
      ending: 'kpi_doux',
    },
    fin_optimise: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'content', t: 'Parfait. Je repars avec des pistes concrètes. Je vous mets cinq étoiles. Enfin, quatre, il y a eu un temps mort à la dixième minute.' },
        { s: 'narr', t: 'Il relance son chronomètre en passant la porte. Vous entendez le bip depuis le couloir.' },
      ],
      ending: 'optimise',
    },
    fin_burnout: {
      phase: 'conclusion',
      scene: 'dim',
      lines: [
        { s: 'thibault', m: 'neutre', t: 'Appeler mon père. Bien. C’est noté. Je l’intègre au planning. Jeudi, 7 h 45, entre deux calls.' },
        { s: 'narr', t: 'Il l’a noté comme une tâche de plus. Vous sentez que c’était trop tôt. Qu’il n’était pas encore prêt à entendre le « mais » sans tomber.' },
      ],
      ending: 'burnout',
    },
  },
  endings: {
    chaise: {
      title: 'Le château de sable',
      kind: 'reussite',
      stars: 3,
      text: [
        'À Biarritz, le premier jour, Thibault a fait un château de sable énorme. Trois tours, un pont-levis, des douves. Deux enfants sont venus l’aider. Il ne les a pas managés.',
        'La marée est montée. Le château est parti. Thibault l’a regardé fondre, assis sur sa serviette. Il a dit à voix haute « Très bien », et il s’est arrêté là. Pas de « mais ».',
        'Il n’a photographié que trois couchers de soleil sur dix. Il a passé le reste du temps sur une chaise longue. Il dit que c’est « le meilleur 30 % de sa vie ».',
      ],
      diagnosis: 'Perfectionnisme nourri par une exigence parentale intériorisée. Première expérience de plaisir sans évaluation. Le « mais » est toujours là, mais il a appris à ne pas le laisser finir la phrase.',
      invoice: '60 €. Payés par virement, objet : « Très bien. » (Point final.)',
      reward: { icon: '🏰', name: 'Le seau de plage', desc: 'Un petit seau bleu, avec un peu de sable de Biarritz dedans. Sans tableau.' },
    },
    pere: {
      title: 'Très bien. Point.',
      kind: 'reussite',
      stars: 3,
      text: [
        'Thibault a appelé son père. Il a dit : « Je pars dix jours. Je ne t’enverrai pas de nouvelles du travail. » Son père a dit « Très bien, mais… » Thibault a dit : « Non, papa. Juste très bien. »',
        'Il y a eu un long silence. Puis son père a dit, d’une voix bizarre : « Ta mère et moi, on n’est jamais partis. Je le regrette, tu sais. » Thibault ne l’avait jamais entendu regretter quoi que ce soit.',
        'Son père est venu le chercher à la gare au retour. Il ne lui a pas demandé de rapport. Il lui a demandé si l’eau était bonne.',
      ],
      diagnosis: 'Confrontation douce et réussie à la figure du père exigeant, qui s’est révélé lui aussi prisonnier de son modèle. Pronostic : très bon, pour les deux.',
      invoice: '60 €. Plus une carte de Biarritz signée de son père : « Merci de me l’avoir rendu un peu. »',
      reward: { icon: '📞', name: 'Le coup de fil sans « mais »', desc: 'Une facture téléphonique avec un appel de 47 minutes, surligné. Le plus long de sa vie.' },
    },
    kpi_doux: {
      title: 'Une seule colonne',
      kind: 'progres',
      stars: 2,
      text: [
        'Thibault est parti à Biarritz avec un tableau d’une seule colonne : « Est-ce que j’ai passé un bon moment ? » Il a répondu oui sept fois sur dix. Il a fait un graphique. Petit. Discret. Avec une courbe de tendance.',
        'Il a découvert qu’il aimait les glaces au caramel au beurre salé, et les romans policiers lus en entier sans prendre de notes.',
        'Il a toujours besoin de mesurer. Mais il mesure enfin la bonne chose.',
      ],
      diagnosis: 'Compromis intelligent : le besoin de contrôle est détourné vers le plaisir. Le travail de fond sur l’exigence paternelle reste à faire.',
      invoice: '60 €. Facture envoyée avec un graphique en annexe : « Satisfaction séance : 87 % ».',
      reward: { icon: '📈', name: 'Le graphique du bonheur', desc: 'Une courbe qui monte. Légende : « Bons moments, Biarritz ». Il l’a fait plastifier.' },
    },
    optimise: {
      title: 'Quatorze sur quatorze',
      kind: 'rate',
      stars: 0,
      text: [
        'Thibault a passé des vacances parfaitement optimisées : 42 km de nage, 11 livres, 10 couchers de soleil, 8 heures de sommeil chronométrées par nuit, siestes de 26 minutes exactement.',
        'Il est rentré plus fatigué qu’avant de partir, avec un rapport de vacances de 23 pages, qu’il a envoyé à son père. Son père a répondu : « Très bien. Mais tu aurais pu en profiter pour bosser un peu. »',
        'Il a repris rendez-vous. Pour « améliorer les indicateurs de récupération ».',
      ],
      diagnosis: 'Collusion avec le système perfectionniste. Les vacances sont devenues un projet de plus, avec livrables.',
      invoice: '60 €. Plus une évaluation de votre séance : 4/5. « Axe d’amélioration : temps mort à la 10e minute. »',
      reward: { icon: '⏱️', name: 'Le chronomètre', desc: 'Il l’a oublié sur le fauteuil. Il affiche toujours 6 min 42. Il ne s’arrête plus.' },
    },
    burnout: {
      title: 'Le stagiaire qui tenait les pieds',
      kind: 'gene',
      stars: 1,
      text: [
        'Thibault n’a pas appelé son père : la tâche a été reportée trois fois dans son planning. Il est parti à Biarritz avec son ordinateur « au cas où ».',
        'Le troisième jour, il a fait un nouveau malaise, cette fois sur la plage, en pleine séance de nage chronométrée. Un maître-nageur l’a ramené au bord. Il s’est réveillé avec quelqu’un qui lui tenait les pieds en l’air. Encore.',
        'Son médecin l’a arrêté trois semaines. C’est seulement là, dans un lit d’hôpital, qu’il a appelé son père. Pas pour un rapport. Pour dire qu’il avait peur.',
      ],
      diagnosis: 'Il n’était pas prêt : la consigne a été transformée en tâche. Le corps a dit stop avant la tête. Heureusement sans gravité, et c’est peut-être là que tout commence.',
      invoice: '60 €. Réglés depuis l’hôpital. Il a ajouté un mot : « Vous aviez raison. Mais. »',
      reward: { icon: '🩹', name: 'L’attelle', desc: 'Il s’est foulé le poignet en tombant. Il dit que c’est « le premier objectif raté de sa vie dont il est content ».' },
    },
  },
}
