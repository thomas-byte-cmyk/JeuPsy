import type { Patient } from '../../engine/types'

/**
 * KÉVIN — Le séducteur maladroit
 * Ce qu'il dit : il n'arrive pas à séduire, malgré « la méthode ». Il veut que la psy (et sexologue)
 * valide ses techniques, tirées d'un livre de 1974 trouvé chez son grand-père : « L'Art de plaire en 12 leçons ».
 * Ce qui se passe vraiment : très timide, peur panique du rejet depuis le collège. Il récite des
 * techniques pour ne jamais être lui-même : si on le rejette, c'est la méthode qu'on rejette, pas lui.
 * Il y a une collègue, Sabrina, avec qui il parle normalement… quand il oublie de la séduire.
 *
 * Humour léger, jamais graphique. Il faut ne PAS se moquer de lui, ne PAS valider le livre,
 * et l'amener à voir qu'il est plus intéressant que sa méthode.
 */
export const kevin: Patient = {
  id: 'kevin',
  name: 'Kévin Douvre',
  age: '29 ans',
  job: 'Technicien en maintenance d’ascenseurs',
  archetype: 'Le séducteur maladroit',
  motif: '« Utilise des techniques de drague apprises dans un livre de 1974. » (Il a demandé à la secrétaire si elle « venait souvent ici ». Elle y travaille.)',
  difficulty: 1,
  file: [
    'Célibataire. « Statistiquement, ça devrait marcher, j’ai fait 43 tentatives. »',
    'A consulté une sexologue « pour un avis d’experte sur la leçon 7 ».',
    'Porte une eau de toilette au vétiver. Beaucoup. La salle d’attente a dû être aérée.',
  ],
  characters: {
    kevin: {
      name: 'Kévin',
      color: '#D17A22',
      look: {
        skin: '#E9BE98',
        hair: '#2E2A26',
        hairStyle: 'meche',
        outfit: '#9B2C3E',
        outfit2: '#F4E9D8',
        accessories: ['noeud-pap'],
        build: 'fin',
      },
    },
  },
  decor: { time: 'midi', accent: '#D17A22', seat: 'fauteuil', props: [] },
  startGauges: { confiance: 35, bienEtre: 35, relation: 30 },
  clues: {
    livre: 'Le livre « L’Art de plaire en 12 leçons » (1974) vient de son grand-père, Marcel.',
    rejet: 'Au collège, il a déclaré sa flamme devant toute la classe. Elle a ri. Tout le monde a ri.',
    bouclier: 'Avec la méthode, si on le rejette, c’est la méthode qu’on rejette. Pas lui.',
    sabrina: 'Avec Sabrina, sa collègue, il parle normalement. Ils rient. Quand il oublie la méthode.',
    ascenseurs: 'Quand il parle d’ascenseurs, il est drôle, précis, passionnant. Lui-même.',
  },
  retour: {
    '*': [
      { s: 'narr', t: 'Kévin est de retour. Un peu moins de vétiver, cette fois. Il entre, hésite, et ne vous fait pas de baisemain. C’est un progrès.' },
    ],
    ascenseur: [
      { s: 'narr', t: 'Kévin est de retour. Sabrina l’attend en bas, dans la voiture. Il vous le dit trois fois, en rougissant, avant même de s’asseoir.' },
    ],
    marcel: [
      { s: 'narr', t: 'Kévin est de retour. Il a rendu le livre à son grand-père Marcel, qui a ri pendant dix minutes, puis lui a raconté comment il avait vraiment rencontré sa grand-mère. Ce n’était dans aucune leçon.' },
    ],
    lecon13: [
      { s: 'narr', t: 'Kévin est de retour. Il vous tend une feuille : « Leçon 13 : être soi-même ». Il l’a écrite à la main et glissée dans le livre. Il se demande si ça compte comme une méthode.' },
    ],
    lecon7: [
      { s: 'narr', t: 'Kévin est de retour. Il porte un foulard en soie et sent très, très fort le vétiver. La leçon 7, visiblement, n’a pas marché.' },
    ],
    vexe: [
      { s: 'narr', t: 'Kévin est de retour. Il a l’air de quelqu’un qui a beaucoup hésité devant la porte. Il s’assoit sur le bord du fauteuil, prêt à partir à la première moquerie.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Un jeune homme en nœud papillon entre, s’incline légèrement, et vous tend la main paume vers le bas, comme pour un baisemain. Vous la serrez. Il a l’air déstabilisé.' },
        { s: 'kevin', m: 'content', t: 'Mademoiselle. Pardon. Madame. Docteure. Je vous ai apporté ceci : une rose. Leçon 2 : « Ne jamais arriver les mains vides ».' },
        { s: 'narr', t: 'C’est une rose en plastique. Elle a l’étiquette d’une station-service.' },
        { s: 'kevin', m: 'neutre', t: 'Je viens pour un avis professionnel. J’applique une méthode de séduction éprouvée, mais les résultats ne sont pas au rendez-vous. Statistiquement, je suis à 0 sur 43.' },
      ],
      choices: [
        { t: 'Une méthode éprouvée ? Racontez-moi.', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'methode' },
        { t: 'Merci pour la rose. Vous avez l’air un peu nerveux, Kévin.', tag: 'empathie', fx: { relation: 10, confiance: 5 }, next: 'nerveux' },
        { t: '0 sur 43 ! C’est presque un record.', tag: 'absurde', fx: { confiance: -15, bienEtre: -10, set: ['moque'] }, next: 'vexe' },
        { t: 'Les méthodes de séduction, ça ne marche pas. Il faut être naturel.', tag: 'conseil', fx: { confiance: -5, patience: -3 }, next: 'naturel' },
      ],
    },

    // ───────── DISCUSSION ─────────
    methode: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Il sort de sa sacoche un livre à la couverture orange, aux coins usés : « L’Art de plaire en 12 leçons — Édition 1974 ». Il le pose sur la table basse avec respect.' },
        { s: 'kevin', m: 'content', t: 'Leçon 1 : « Complimentez sa coiffure ». Leçon 4 : « Parlez de votre automobile ». Leçon 7 : « Le foulard de soie et l’eau de Cologne ». Leçon 9 : « Le slow ».' },
        { s: 'kevin', m: 'pensif', t: 'Le problème, c’est la leçon 9. Il n’y a plus de slows nulle part. J’ai demandé au DJ du mariage de ma cousine. Il m’a regardé comme si j’avais demandé un fax.' },
      ],
      fx: { clues: ['livre'] },
      choices: [
        { t: 'D’où vient ce livre ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'marcel' },
        { t: 'Et quand vous appliquez la leçon 1, qu’est-ce qui se passe ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'tentatives' },
        { t: 'Je vais vous donner mon avis d’experte sur la leçon 7.', tag: 'absurde', fx: { bienEtre: 10, patience: -5 }, next: 'lecon7' },
      ],
    },
    nerveux: {
      phase: 'discussion',
      lines: [
        { s: 'kevin', m: 'gene', t: 'Nerveux ? Moi ? Non. Enfin. Si. Un peu. Beaucoup. Je transpire du vétiver.' },
        { s: 'kevin', m: 'triste', t: 'Je suis toujours comme ça avec les femmes. Sauf au travail. Au travail, je parle d’ascenseurs, et là ça va.' },
      ],
      fx: { clues: ['ascenseurs'] },
      choices: [
        { t: 'Parlez-moi d’ascenseurs, alors.', tag: 'curiosite', fx: { relation: 15, bienEtre: 10, set: ['ascenseurs'] }, next: 'ascenseurs' },
        { t: 'Et avec les femmes, en dehors du travail, ça se passe comment ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'methode' },
      ],
    },
    naturel: {
      phase: 'discussion',
      lines: [
        { s: 'kevin', m: 'surpris', t: 'Naturel ? Mais le naturel, c’est le pire ! Le naturel, c’est moi. Et moi, ça ne marche pas. C’est prouvé.' },
        { s: 'kevin', m: 'triste', t: 'Avec la méthode, au moins, si ça rate, c’est la méthode qui rate.' },
      ],
      fx: { clues: ['bouclier'] },
      choices: [
        { t: 'Si ça rate avec la méthode, ce n’est pas vous qu’on rejette. C’est ça ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'bouclier' },
        { t: '« C’est prouvé » ? Qui vous l’a prouvé ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'college' },
      ],
    },
    vexe: {
      phase: 'discussion',
      scene: 'dim',
      lines: [
        { s: 'kevin', m: 'triste', t: 'Ah. Oui. Ha ha. C’est drôle. Tout le monde trouve ça drôle.' },
        { s: 'narr', t: 'Il range la rose dans sa sacoche. Il redresse son nœud papillon. Il a le regard de quelqu’un qui a déjà entendu ce rire, il y a longtemps.' },
      ],
      choices: [
        { t: 'Pardon, Kévin. C’était maladroit de ma part. Ce n’est pas drôle pour vous.', tag: 'empathie', fx: { confiance: 15, relation: 5 }, next: 'college' },
        { t: 'Bon, alors, cette méthode ?', tag: 'curiosite', fx: { confiance: -5 }, next: 'methode' },
        { t: 'Allez, il faut savoir rire de soi !', tag: 'jugement', fx: { confiance: -15 }, next: 'fin_vexe' },
      ],
    },
    lecon7: {
      phase: 'discussion',
      lines: [
        { s: 'kevin', m: 'content', t: 'Enfin ! Une experte ! Alors, le foulard de soie : nœud simple ou nœud lavallière ? Et l’eau de Cologne : combien de pulvérisations ? Le livre dit « généreusement ».' },
        { s: 'narr', t: 'Vous respirez. Le cabinet sent encore le vétiver. « Généreusement » a été appliqué au pied de la lettre.' },
      ],
      choices: [
        { t: 'Une pulvérisation. Pas plus. Et oubliez le foulard. Mais dites-moi : pourquoi tenez-vous tant à ce livre ?', tag: 'direct', fx: { comprehension: 10, relation: 5 }, next: 'marcel' },
        { t: 'Lavallière, sept pulvérisations. Vous serez irrésistible.', tag: 'absurde', fx: { comprehension: -10 }, next: 'fin_lecon7' },
      ],
    },

    // ───────── EXPLORATION ─────────
    tentatives: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Leçon 1. J’ai dit à une fille, au cinéma : « Votre coiffure est d’une élégance rare. » Elle avait un bonnet. Elle a changé de place.' },
        { s: 'kevin', m: 'gene', t: 'Leçon 4. J’ai parlé de ma voiture à une fille, à la boulangerie. J’ai une Clio de 2011. Le livre parlait d’une Alpine. J’ai pas tenu la comparaison.' },
      ],
      next: 'bouclier',
    },
    marcel: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'content', t: 'C’est à mon grand-père, Marcel. Il a été marié cinquante-deux ans avec ma grand-mère. Je me suis dit : lui, il savait.' },
        { s: 'kevin', m: 'pensif', t: 'Je ne lui ai jamais demandé, en fait. Comment il l’a rencontrée. J’ai trouvé le livre dans son grenier, et j’ai… supposé.' },
      ],
      fx: { clues: ['livre'], set: ['marcel'] },
      choices: [
        { t: 'Et si vous lui demandiez ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5 }, next: 'bouclier' },
        { t: 'Ce livre, c’est peut-être une façon de ne pas avoir à être vous-même.', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'bouclier' },
      ],
    },
    bouclier: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Le livre, c’est comme une armure. Je récite. Si elle dit non, elle dit non à la leçon 4. Pas à Kévin.' },
        { s: 'kevin', m: 'triste', t: 'Parce que Kévin, il s’est déjà fait dire non. En grand. Devant tout le monde.' },
      ],
      fx: { clues: ['bouclier'] },
      next: 'college',
    },
    college: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'triste', t: 'En quatrième. J’étais amoureux de Jessica Morel. J’ai écrit un poème. Je l’ai lu en classe, pendant le cours de français, parce que la prof avait demandé « un texte personnel ».' },
        { s: 'kevin', m: 'larmes', t: 'Jessica a ri. Puis toute la classe a ri. La prof aussi, un peu, avant de se reprendre. On m’a appelé « Roméo » jusqu’au bac.' },
        { s: 'kevin', m: 'gene', t: 'Depuis, quand je suis moi-même devant une fille, j’entends le rire. Alors j’ai pris le livre. Le livre, on ne s’en moque pas. Enfin… si. Mais c’est lui qu’on moque.' },
      ],
      fx: { clues: ['rejet'] },
      choices: [
        { t: 'Ce jour-là, vous avez été courageux. Et on vous a fait payer ce courage.', tag: 'empathie', fx: { relation: 15, bienEtre: 10, set: ['courage'] }, next: 'sabrina' },
        { t: 'Et aujourd’hui, est-ce qu’il y a quelqu’un avec qui vous n’entendez pas ce rire ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'sabrina' },
        { t: 'C’était il y a quinze ans. Il faut passer à autre chose.', tag: 'jugement', fx: { confiance: -10, bienEtre: -10 }, next: 'sabrina' },
      ],
    },
    ascenseurs: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'content', t: 'Les ascenseurs ? Ah, alors ! Vous savez qu’un ascenseur, ça ne tombe jamais ? Jamais ! Il y a un parachute. Un vrai mot technique : le parachute. Ça bloque la cabine sur les rails.' },
        { s: 'kevin', m: 'rire', t: 'Et les gens appuient dix fois sur le bouton, comme si ça le faisait venir plus vite. Ça ne change rien ! Sauf à Roanne, résidence des Tilleuls, où un petit malin a câblé le bouton en série. Là, si on appuie dix fois, ça annule tout.' },
        { s: 'narr', t: 'Il rit. Il fait de grands gestes. Il a oublié son nœud papillon, le livre, et le vétiver. Il est franchement drôle.' },
      ],
      fx: { clues: ['ascenseurs'], bienEtre: 10 },
      choices: [
        { t: 'Vous êtes passionnant quand vous parlez de ça. Vous le savez ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['passionnant'] }, next: 'sabrina' },
        { t: 'Et le livre, il a une leçon sur les ascenseurs ?', tag: 'absurde', fx: { bienEtre: 5 }, next: 'methode' },
      ],
    },
    sabrina: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Il y a… Sabrina. Elle est au planning, à l’entreprise. Elle m’envoie sur les pannes. On se parle tous les jours, au téléphone.' },
        { s: 'kevin', m: 'content', t: 'Avec elle, je ne pense pas au livre. On rigole. Elle m’appelle « le chevalier du 4e étage » depuis que j’ai délivré une dame âgée et son caniche coincés entre deux paliers.' },
        { s: 'kevin', m: 'panique', t: 'Mais je ne peux pas la séduire, elle. J’ai essayé la leçon 1 une fois. J’ai complimenté sa coiffure. Elle m’a demandé si j’avais pris un coup sur la tête.' },
      ],
      fx: { clues: ['sabrina'] },
      choices: [
        { t: 'Avec Sabrina, quand vous ne la séduisez pas… vous la séduisez déjà, non ?', tag: 'ecoute', next: 'fin_ascenseur_branche' },
        { t: 'Rendez le livre à Marcel. Et demandez-lui comment il a rencontré votre grand-mère.', tag: 'curiosite', next: 'fin_marcel_branche' },
        { t: 'Avec Sabrina, essayez la leçon 9. Le slow. Il doit bien en rester un quelque part.', tag: 'absurde', fx: { comprehension: -5 }, next: 'fin_lecon7' },
      ],
    },
    fin_ascenseur_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'comprehension', min: 30 }, { any: [{ flag: 'passionnant' }, { flag: 'courage' }] }] }, next: 'fin_ascenseur' }],
      else: 'fin_lecon13',
    },
    fin_marcel_branche: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'marcel' }, { gauge: 'relation', min: 40 }] }, next: 'fin_marcel' }],
      else: 'fin_lecon13',
    },
    fin_ascenseur: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'kevin', m: 'surpris', t: 'Je la séduis déjà ? Sans le livre ? En parlant de caniches coincés entre deux étages ?' },
        { s: 'kevin', m: 'pensif', t: 'Alors… je pourrais juste lui proposer un café. Comme moi. Sans compliment sur sa coiffure.' },
        { s: 'kevin', m: 'rire', t: 'Et si elle dit non, ce sera un non à Kévin. Bon. Kévin survivra. Il a un parachute, comme les ascenseurs.' },
      ],
      ending: 'ascenseur',
    },
    fin_marcel: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Demander à Papi Marcel. Je n’y avais jamais pensé. J’avais le livre, je croyais avoir la réponse.' },
        { s: 'kevin', m: 'content', t: 'J’y vais dimanche. Je lui apporte le livre. Et des chouquettes, il adore les chouquettes. Ça, c’est pas une leçon, c’est juste vrai.' },
      ],
      ending: 'marcel',
    },
    fin_lecon13: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Je crois que je vois l’idée. Être moi-même. C’est… flou, comme méthode. Il n’y a pas d’étapes.' },
        { s: 'kevin', m: 'neutre', t: 'Je vais l’écrire. « Leçon 13 ». Comme ça je pourrai l’appliquer.' },
      ],
      ending: 'lecon13',
    },
    fin_lecon7: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'content', t: 'Merci, docteure ! Enfin une validation scientifique ! Je vais appliquer ça dès ce soir.' },
        { s: 'narr', t: 'Il repart en ajustant son nœud papillon, plein d’espoir et de vétiver. Vous ouvrez la fenêtre. Pour l’air. Et un peu par remords.' },
      ],
      ending: 'lecon7',
    },
    fin_vexe: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'triste', t: 'Oui. Rire de soi. Je fais ça depuis la quatrième. Je suis très entraîné.' },
        { s: 'narr', t: 'Il se lève, vous salue d’une petite inclinaison, et laisse la rose en plastique sur le fauteuil. L’étiquette de la station-service est toujours dessus.' },
      ],
      ending: 'vexe',
    },
  },
  endings: {
    ascenseur: {
      title: 'Le chevalier du 4e étage',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le lundi, Kévin a appelé Sabrina pour une panne. À la fin, il a dit : « Et sinon, ça te dirait, un café ? Moi, je veux dire. Pas la leçon 4. » Elle n’a rien compris à la leçon 4. Elle a dit oui.',
        'Ils ont pris un café. Puis un deuxième. Il a parlé de parachutes d’ascenseurs pendant une heure. Elle a trouvé ça « bizarrement passionnant ».',
        'Trois semaines plus tard, ils sont restés coincés ensemble dans l’ascenseur de la résidence des Tilleuls (bouton câblé en série). Personne ne sait vraiment si c’était un accident.',
      ],
      diagnosis: 'Anxiété sociale avec évitement du rejet par une méthode-écran. Il a découvert qu’il plaisait déjà, en étant lui-même. Leçon qui ne figure dans aucun livre de 1974.',
      invoice: '60 €. Payés avec un ticket de caisse au dos : « Café avec Sabrina, mardi 18 h. Moi. »',
      reward: { icon: '🛗', name: 'Le bouton d’ascenseur', desc: 'Un bouton « 4 » récupéré sur un chantier. Kévin dit que c’est « l’étage où tout a commencé ».' },
    },
    marcel: {
      title: 'La vraie leçon de Papi Marcel',
      kind: 'reussite',
      stars: 3,
      text: [
        'Dimanche, Kévin a apporté le livre et des chouquettes à son grand-père. Marcel a reconnu le livre et a éclaté de rire. « Ce truc ? C’était un cadeau de blague de mon beau-frère ! Je ne l’ai jamais lu ! »',
        'Il lui a raconté comment il avait rencontré sa grand-mère : il avait renversé un panier de cerises au marché de Charlieu, ils les avaient ramassées ensemble, et il avait dit « Je suis désolé, je suis maladroit ». Elle avait répondu « Ça se voit, et c’est mignon ».',
        'Kévin est reparti sans le livre, avec une histoire. Il a raconté l’histoire des cerises à Sabrina. Elle a trouvé ça « trop mignon ». C’est un début.',
      ],
      diagnosis: 'Déconstruction d’un modèle idéalisé. Le grand-père n’était pas un expert en séduction : juste un maladroit sincère. Comme Kévin. Pronostic : excellent.',
      invoice: '60 €. Plus une chouquette, un peu écrasée, « de la part de Papi Marcel ».',
      reward: { icon: '🍒', name: 'Les cerises de Charlieu', desc: 'Un petit pot de confiture de cerises. Étiquette écrite par Marcel : « Pour la docteure qui a ouvert le grenier ».' },
    },
    lecon13: {
      title: 'Leçon 13 : être soi-même',
      kind: 'progres',
      stars: 2,
      text: [
        'Kévin a écrit une treizième leçon et l’a glissée dans le livre : « Leçon 13 : être soi-même. Étape 1 : ne pas réciter. Étape 2 : ne pas réciter. Étape 3 : voir étape 1. »',
        'Il l’applique avec la rigueur des autres leçons. C’est un peu raide. Mais il a arrêté le vétiver, et il a parlé dix minutes de vraies choses avec une fille à l’arrêt de bus.',
        'Il a toujours besoin d’une méthode. Celle-ci est meilleure.',
      ],
      diagnosis: 'Prise de conscience réelle, encore enveloppée dans le besoin de contrôle. Il transforme l’authenticité en procédure. On travaillera ça.',
      invoice: '60 €. Payés avec une précision parfaite et un sourire, pour une fois, pas répété.',
      reward: { icon: '📙', name: 'L’Art de plaire en 13 leçons', desc: 'Le livre de 1974, avec une page manuscrite en plus. La meilleure.' },
    },
    lecon7: {
      title: 'Généreusement',
      kind: 'rate',
      stars: 0,
      text: [
        'Kévin a appliqué la leçon 7 avec votre « validation ». Lavallière, eau de Cologne en quantité industrielle. Il est allé au bowling.',
        'Le bowling a dû être évacué dix minutes. Un enfant a dit : « Maman, le monsieur sent la forêt. » Ce n’était pas un compliment.',
        'Statistiquement, Kévin est maintenant à 0 sur 47. Il a ajouté une note dans la marge : « validé par une sexologue ». Votre réputation est en jeu.',
      ],
      diagnosis: 'Validation complaisante d’une stratégie d’évitement. Il est reparti avec son armure, en plus lourde, et parfumée.',
      invoice: '60 €. L’enveloppe sent le vétiver. Le cabinet aussi, depuis trois jours.',
      reward: { icon: '🌹', name: 'La rose de station-service', desc: 'En plastique. Avec l’étiquette. Elle ne fanera jamais, c’est déjà ça.' },
    },
    vexe: {
      title: 'Roméo, le retour',
      kind: 'gene',
      stars: 0,
      text: [
        'Kévin est reparti en ayant entendu, encore une fois, le rire de la classe de quatrième. Cette fois, il venait de vous.',
        'Il a rangé le livre, et il a décidé d’arrêter « tout ça ». Pas la méthode : les rencontres.',
        'Sabrina lui a demandé au téléphone pourquoi il avait l’air triste. Il a dit : « Rien. Une panne. » Ce n’était pas faux.',
      ],
      diagnosis: 'Moquerie face à une blessure de rejet. Vous avez rejoué la scène d’origine. C’est l’exact contraire de ce qu’il fallait.',
      invoice: '60 €. Posés sur le fauteuil, à côté de la rose en plastique.',
      reward: { icon: '🎀', name: 'Le nœud papillon abandonné', desc: 'Il l’a laissé dans la salle d’attente. Vous le gardez. Au cas où il reviendrait le chercher.' },
    },
  },
}
