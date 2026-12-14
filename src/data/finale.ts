/**
 * LE GRAND FINAL — « La galette du cabinet », vendredi 8 janvier, 19 h 30.
 * Tous les patients passent à la Maison de Santé pour tirer les rois.
 * Chacun dit un mot qui dépend de la fin obtenue lors de sa séance de suivi (semaine 2).
 * Clé '*' : réplique par défaut (craquage, ou fin non prévue).
 */
export interface FinaleGuest {
  /** id du patient de suivi (semaine 2) */
  patientId: string
  /** qui parle (prénom affiché) */
  who: string
  lines: Record<string, string>
}

export const FINALE_INTRO: string[] = [
  'Vendredi 8 janvier, 19 h 30. La Maison de Santé est fermée. Enfin, presque : il y a de la lumière dans votre cabinet.',
  'Quelqu’un a poussé la table basse, posé une galette sur le petit aquarium (le poisson n’a rien dit), et accroché une guirlande au miroir soleil.',
  'On frappe. Puis on frappe encore. Puis on ne frappe plus, parce que tout le monde est entré.',
]

export const FINALE_GUESTS: FinaleGuest[] = [
  {
    patientId: 'gerard2',
    who: 'Gérard',
    lines: {
      atelier: 'Gérard est venu avec son fils. Ils ont apporté le couteau à galette, poncé à la main. « On l’a fait à deux. Sans parler. C’était très bien. »',
      coloc: 'Gérard frappe trois fois à la porte du cabinet, pas dix. Il vous le fait remarquer, très fier. Son fils, derrière lui, lève les yeux au ciel avec tendresse.',
      liste: 'Gérard vous tend le mot de son fils, encadré : « Je ne suis pas une tondeuse. » Il dit qu’il a compris. Il a quand même vérifié l’ampoule du couloir en entrant.',
      '*': 'Gérard arrive avec un sac de bricolage, au cas où. Il ne répare rien. Il le dit lui-même : « Ce soir, je ne répare rien. »',
    },
  },
  {
    patientId: 'clemence2',
    who: 'Clémence',
    lines: {
      oui: 'Clémence arrive avec Hugo et un faire-part : « Juin. On verra. » Elle n’a pas de tableur. Elle a une bague, et elle n’arrête pas de la regarder.',
      dragees: 'Clémence apporte des dragées bleu fluo « pour la galette ». Ce n’est pas du tout l’usage. Elle s’en moque. C’est merveilleux.',
      planc: 'Clémence a prévu un plan B si la fève n’est pas dans la galette. Elle le range dans son sac quand vous la regardez. « Réflexe. »',
      '*': 'Clémence arrive pile à l’heure. Elle a laissé son agenda dans la voiture. Elle y pense toute la soirée, mais elle l’a laissé.',
    },
  },
  {
    patientId: 'philippe2',
    who: 'Philippe',
    lines: {
      eleve: 'Philippe dit qu’un élève lui a écrit « merci m’sieur ». Il cite Kierkegaard pour l’occasion, puis s’arrête net. « Non. Juste : ça m’a fait du bien. »',
      annotation: 'Philippe annonce qu’il a appris une phrase sans philosophe dedans : « Ma porte est ouverte. » Il la répète à tout le monde. Ça marche bien.',
      copie: 'Philippe vous prend à part. « J’ai appris quelque chose de difficile ce mois-ci. Merci de ne pas m’avoir mis 14. »',
      '*': 'Philippe arrive avec une carte postale de Lyon dans la poche de sa veste. Il la touche de temps en temps, comme un porte-bonheur.',
    },
  },
  {
    patientId: 'aurelie2',
    who: 'Aurélie',
    lines: {
      poste: 'Aurélie arrive en tailleur, avec des cartes de visite toutes neuves. « Cheffe comptable. » Elle en donne une à chacun. Même au poisson.',
      negocie: 'Aurélie arrive seule, un vendredi soir. Les enfants sont avec Mathieu, le mercredi et le vendredi, maintenant. Elle n’a appelé que deux fois. Elle trouve ça énorme.',
      refus: 'Aurélie arrive avec un cookie pour vous, comme toujours. Avant de partir, elle demande, tout bas : « Vous croyez qu’on peut changer d’avis, l’année prochaine ? » Oui. On peut.',
      '*': 'Aurélie arrive avec un dinosaure en plastique dans la poche. Elle dit que c’est pour vous. Puis que c’est pour elle. Elle le garde.',
    },
  },
  {
    patientId: 'kevin2',
    who: 'Kévin',
    lines: {
      soi: 'Kévin arrive avec Sabrina. Il dit « bonsoir ». Juste « bonsoir ». Sabrina lui serre la main très fort, comme on serre la main d’un chevalier.',
      fiches: 'Kévin sort une fiche bristol de sa poche : « Bonne année ». Il la lit. Puis il la range, et il ajoute, sans fiche : « Et merci. » Ça, ce n’était pas écrit.',
      script: 'Kévin vous complimente sur votre sourire, puis s’arrête, rougit, et dit : « Pardon. Réplique 2. Je travaille dessus. »',
      '*': 'Kévin vérifie que l’ascenseur de la Maison de Santé fonctionne bien. Il fonctionne. Il a l’air un peu déçu.',
    },
  },
  {
    patientId: 'albert2',
    who: 'Albert',
    lines: {
      sylvie: 'Albert arrive avec sa fille Martine, venue de Grenoble pour le week-end. Il vous la présente : « C’est elle, la vraie raison. » Martine fait semblant de ne pas pleurer.',
      essai: 'Albert dit qu’il ne sait toujours pas pour Grenoble. Il le dit avec un grand sourire. « Je ne sais pas, et je l’ai dit à Martine. C’est nouveau. »',
      volets: 'Albert passe, dit « ça va », et dépose une brioche de chez Mercier. Puis il revient sur ses pas : « Enfin… pas tant que ça. On en reparle ? » Oui.',
      '*': 'Albert arrive avec une brioche de chez Mercier, rue de la République. Il en garde un morceau dans sa poche. Pour quelqu’un qui attend sur un balcon.',
    },
  },
  {
    patientId: 'couple2',
    who: 'Nadia & Bruno',
    lines: {
      porte: 'Nadia et Bruno arrivent main dans la main. Bruno porte le pull au renne. Nadia dit que Ginette est rentrée chez elle, et que le coussin du milieu a été déclassé.',
      hotel: 'Nadia et Bruno arrivent en retard, en riant. Ils sortaient d’une « formation sur les cloisons ». Personne ne pose de question.',
      verveine: 'Nadia et Bruno arrivent avec… Ginette. Elle a apporté de la verveine pour tout le monde. Nadia vous lance un regard qui veut dire : « Rendez-vous lundi ? »',
      '*': 'Nadia et Bruno s’assoient sur le canapé. Pas aux deux bouts. Au milieu. Bruno demande s’il peut avoir la part avec la fève, « pour le dossier ».',
    },
  },
  {
    patientId: 'thibault2',
    who: 'Thibault',
    lines: {
      peche: 'Thibault arrive avec son père. Ils sont restés une heure au bord de la Loire avant de venir, à ne rien prendre. Ils ont les joues rouges et l’air très content.',
      ligne: 'Thibault annonce que son père a écrit, dans sa liste, « une chose que j’aime : la galette ». Il a imprimé la liste. Il l’a laissée dans la voiture.',
      onglet4: 'Thibault demande combien de parts il y a, et calcule le rendement de la galette par invité. Puis il pose son téléphone, de lui-même. Un petit pas.',
      '*': 'Thibault s’assoit et mange sa part sans regarder sa montre. Il le fait exprès, et il vous le dit. Ce n’est pas encore naturel, mais c’est sincère.',
    },
  },
  {
    patientId: 'jeanmichel2',
    who: 'Jean-Michel',
    lines: {
      phrase: 'Jean-Michel arrive avec Josiane, et une aquarelle sous le bras. Il la tend sans un mot. Josiane explique : « Il voulait que ce soit le tableau qui parle. »',
      trois: 'Jean-Michel demande la parole pour un discours de bonne année. Il tient le chronomètre lui-même. Trois minutes et deux secondes. Il s’excuse pour les deux secondes.',
      conference: 'Jean-Michel commence à raconter le deuxième ferry. Josiane lui pose doucement un morceau de galette dans la bouche. Il mâche. Elle sourit. Ça marche.',
      '*': 'Jean-Michel annonce, très solennel : « Ce soir, j’écoute. » Il tient onze minutes. C’est son record.',
    },
  },
  {
    patientId: 'yann2',
    who: 'Yann',
    lines: {
      rendu: 'Yann arrive avec Léa. Et Gilbert. Gilbert a apporté un gratin. « Pour la galette. » Personne ne comprend. Tout le monde en mange.',
      tiroir: 'Yann arrive avec des chaussettes dépareillées. Il vous fait un clin d’œil : le post-it est toujours dans le tiroir. Il n’y pense presque plus. Presque.',
      une_fois: 'Yann arrive seul. Il dit qu’il a parlé à Léa, enfin, de Cindy. « Trop tard, peut-être. Mais je lui ai dit. » Il reprend rendez-vous pour lundi.',
      '*': 'Yann jette un œil par la fenêtre en arrivant. Pas de Twingo jaune. Il rit de lui-même. C’est le plus beau progrès de la soirée.',
    },
  },
]

export const FINALE_FEVE: string[] = [
  'Vient le moment de tirer les rois. Jean-Michel veut commenter le tirage « comme à Longchamp ». Josiane l’en empêche avec tendresse.',
  'Clémence découpe la galette en parts parfaitement égales. Thibault vérifie. Elles sont parfaitement égales.',
  'Vous croquez dans votre part. Il y a quelque chose de dur. Tout le monde se tait. Même Jean-Michel.',
  'C’est la fève. Une toute petite fève en porcelaine, en forme… de fauteuil bleu nuit. Votre fauteuil.',
  'Albert pose la couronne sur votre tête. Kévin applaudit. Le pigeon, à la fenêtre, fait « rrrou ». Gérard dit que la couronne est un peu de travers, et pour une fois il ne la répare pas.',
]
