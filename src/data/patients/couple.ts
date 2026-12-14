import type { Patient } from '../../engine/types'

/**
 * NADIA & BRUNO — Le couple en panne
 * Ce qu'ils disent : « le dossier » est au point mort depuis huit mois.
 * Ce qui se passe vraiment : à force d'euphémismes, ils ne savent plus parler de leur intimité
 * (ils font littéralement leur déclaration d'impôts à la place). Cercle vicieux classique :
 * Nadia évite la tendresse parce que chaque câlin ressemble à une demande ; Bruno se protège
 * du refus par des blagues. Désirs de rythmes différents (travail de nuit).
 *
 * Mécanique propre : compteurs « nadia » / « bruno ». Si la psy prend trop parti pour l'un,
 * l'autre se ferme. Il faut rester l'alliée des DEUX.
 */
export const couple: Patient = {
  id: 'couple',
  name: 'Nadia & Bruno Ferrandon',
  age: '41 et 43 ans',
  job: 'Infirmière de nuit / Professeur de SVT',
  archetype: 'Le couple en panne',
  motif: '« Consultation de couple. Motif noté par Monsieur : “le dossier”. Motif noté par Madame : “voir avec Bruno”. »',
  difficulty: 3,
  file: [
    'Mariés depuis 15 ans. Deux ados, 12 et 14 ans, « qui savent tout et ne disent rien ».',
    'Ont réservé une séance de couple (100 €). Bruno a demandé si le tarif était « par personne ou par dossier ».',
    'Arrivés séparément. Nadia sort d’une garde de nuit.',
  ],
  characters: {
    nadia: {
      name: 'Nadia',
      color: '#8E5BA8',
      look: {
        skin: '#C98E6B',
        hair: '#1E1414',
        hairStyle: 'boucles',
        outfit: '#7FA7A0',
        outfit2: '#E8E1D3',
        accessories: ['boucles-oreilles'],
        build: 'moyen',
      },
    },
    bruno: {
      name: 'Bruno',
      color: '#3E8E6E',
      look: {
        skin: '#EBC3A0',
        hair: '#6B4A2E',
        hairStyle: 'meche',
        outfit: '#C4793E',
        outfit2: '#F2E3C6',
        facial: 'barbe',
        accessories: ['lunettes-rondes', 'gilet'],
        build: 'moyen',
      },
    },
  },
  decor: { time: 'soir', accent: '#B8584A', seat: 'canape', props: ['calendrier'] },
  startGauges: { confiance: 30, bienEtre: 25, relation: 25 },
  clues: {
    dossier: 'Ils appellent leur intimité « le dossier ». Le mot date de quand les enfants étaient petits.',
    impots: 'À force, ils font vraiment de la paperasse : trois déclarations d’impôts cette année.',
    nuit: 'Nadia travaille de nuit. Ils se croisent dans l’entrée, entre un café et un « bonne nuit » à 7 h du matin.',
    calin: 'Nadia évite les câlins parce qu’elle a peur qu’ils soient « une demande ».',
    blagues: 'Bruno fait des blagues quand il a peur d’être rejeté.',
    tendresse: 'Ils ont perdu la tendresse « sans enjeu », celle qui ne mène nulle part.',
  },
  // Quand Nadia et Bruno reviennent (la consultation est rejouée).
  retour: {
    '*': [
      { s: 'narr', t: 'Nadia et Bruno sont de retour. Même canapé, mêmes extrémités. Bruno vous fait un petit signe, comme à une vieille connaissance. Nadia a encore gardé son manteau.' },
    ],
    moratoire: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour, assis au milieu du canapé. Plus de trottinette entre eux. Ils ont une tête de lycéens convoqués.' },
      { s: 'nadia', m: 'gene', t: 'On a désobéi.' },
      { s: 'bruno', m: 'rire', t: 'Deux fois. Mais on revient pour faire les choses dans l’ordre, cette fois. Depuis le début.' },
    ],
    affiche: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour. Bruno a apporté l’affiche plastifiée « ZONE CÂLINS ». Nadia a apporté de quoi la décoller.' },
    ],
    en_ligne: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour. En s’asseyant, Bruno murmure « je reste en ligne ». Nadia rougit. Vous faites semblant de ne pas avoir entendu.' },
    ],
    grille_pain: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour. Ils sentent légèrement le pain grillé. Vous ne posez pas de question. Vraiment.' },
    ],
    etretat: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour, bronzés, reposés, et toujours chacun à un bout du canapé. Bruno tient une carte postale d’Étretat.' },
      { s: 'nadia', m: 'pensif', t: 'Il a plu. On a rempli la taxe foncière face à la mer. On se dit qu’il faudrait peut-être reprendre depuis le début.' },
    ],
    tribunal: [
      { s: 'narr', t: 'Nadia et Bruno sont de retour. Contre toute attente. Ils se tiennent la main et vous regardent avec une méfiance parfaitement synchronisée.' },
      { s: 'bruno', m: 'colere', t: 'On vous laisse une deuxième chance. Mais on a notre yaourt à la vanille sur nous. Au cas où.' },
    ],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { not: 'revient' }, t: 'Ils s’assoient chacun à une extrémité du canapé. Entre eux, on pourrait garer une trottinette. Bruno fait rebondir son genou. Nadia a gardé son manteau.' },
        { s: 'bruno', m: 'content', t: 'Bonjour ! Alors on vient pour… comment dire… le dossier.' },
        { s: 'nadia', m: 'colere', t: 'Bruno.' },
        { s: 'bruno', m: 'surpris', t: 'Quoi ? C’est toi qui as choisi le mot !' },
        { s: 'nadia', m: 'gene', t: 'Il y a huit ans. Pour que les enfants ne comprennent pas.' },
        { s: 'bruno', m: 'triste', t: 'Les enfants ont 12 et 14 ans. Ils savent très bien ce que c’est, le dossier. C’est nous qui ne savons plus.' },
      ],
      fx: { clues: ['dossier'] },
      choices: [
        { t: 'Qu’est-ce que vous mettez, chacun, dans ce « dossier » ?', tag: 'curiosite', fx: { comprehension: 10, confiance: 5 }, next: 'contenu' },
        { t: 'Nadia, vous avez gardé votre manteau. Comment vous sentez-vous d’être ici ?', tag: 'empathie', fx: { relation: 5, count: { nadia: 1 } }, next: 'nadia_ici' },
        { t: 'Vous parlez de votre vie sexuelle, donc.', tag: 'direct', fx: { comprehension: 10, set: ['mots'] }, next: 'direct' },
        { t: 'Et ce dossier, il est rangé dans quel tiroir ?', tag: 'absurde', fx: { bienEtre: 10, comprehension: 5 }, next: 'tiroir' },
      ],
    },

    // ───────── DISCUSSION ─────────
    contenu: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'content', t: 'Moi ? Facile. Dans le dossier, il y a… le dossier. Vous voyez. L’essentiel.' },
        { s: 'nadia', m: 'pensif', t: 'Moi, il y a la fatigue. Les horaires. Le fait qu’on ne se voit que dans l’entrée. Et lui qui me regarde comme un distributeur en panne.' },
        { s: 'bruno', m: 'triste', t: 'Je ne te regarde pas comme un distributeur. Je te regarde comme… un distributeur que j’aime.' },
      ],
      choices: [
        { t: 'Vous ne mettez pas du tout la même chose dans le même mot.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, count: { nadia: 1, bruno: 1 } }, next: 'meme_mot' },
        { t: 'Bruno, « un distributeur que j’aime », c’est une blague ?', tag: 'direct', fx: { comprehension: 5, count: { nadia: 1 } }, next: 'blague_bruno' },
        { t: 'Parlez-moi de ces horaires, Nadia.', tag: 'curiosite', fx: { comprehension: 10, count: { nadia: 1 } }, next: 'nuit' },
      ],
    },
    meme_mot: {
      phase: 'discussion',
      lines: [
        { s: 'nadia', m: 'surpris', t: 'Ah. Oui. C’est… exactement ça.' },
        { s: 'bruno', m: 'pensif', t: 'Attends. Toi, quand je dis « dossier », tu entends « fatigue » ? Depuis huit ans ?' },
        { s: 'nadia', m: 'gene', t: 'Et toi, tu entends quoi, quand je dis « pas ce soir » ?' },
        { s: 'bruno', m: 'triste', t: 'J’entends « pas toi ».' },
      ],
      fx: { set: ['malentendu'] },
      next: 'impots',
    },
    nadia_ici: {
      phase: 'discussion',
      lines: [
        { s: 'nadia', m: 'gene', t: 'Je… Je sors d’une garde. Douze heures. J’ai encore l’odeur de la Bétadine.' },
        { s: 'nadia', m: 'triste', t: 'Et honnêtement ? J’ai l’impression d’être convoquée. Comme si c’était ma faute, tout ça.' },
        { s: 'bruno', m: 'surpris', t: 'Ta faute ? Mais je n’ai jamais dit ça !' },
      ],
      choices: [
        { t: 'Ici, on ne cherche pas de coupable. On cherche comment vous vous êtes perdus.', tag: 'empathie', fx: { confiance: 10, relation: 10, count: { nadia: 1, bruno: 1 }, set: ['v_perdus'] }, next: 'impots' },
        { t: 'Bruno, qu’est-ce que vous entendez quand Nadia dit ça ?', tag: 'curiosite', fx: { comprehension: 10, count: { bruno: 1 } }, next: 'bruno_entend' },
        { t: 'Nadia, vous avez le droit d’être fatiguée. C’est à lui de comprendre.', tag: 'jugement', fx: { count: { nadia: 2 }, confiance: -5 }, next: 'parti_pris' },
      ],
    },
    direct: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'gene', t: 'Ouh là. Oui. Enfin. On peut le dire comme ça. Si on est… très direct.' },
        { s: 'nadia', m: 'content', t: 'Merci. Enfin quelqu’un qui dit les mots. Huit ans qu’on parle comme des notaires.' },
        { s: 'bruno', m: 'gene', t: 'Moi, j’aimais bien « dossier ». C’était discret. Bon. Notre vie… sexuelle. Voilà. C’est dit. Je vais boire un verre d’eau.' },
      ],
      fx: { count: { nadia: 1 } },
      choices: [
        { t: 'Bruno, ça vous gêne de dire le mot ?', tag: 'curiosite', fx: { comprehension: 10, count: { bruno: 1 } }, next: 'bruno_gene' },
        { t: 'Pourquoi avoir eu besoin d’un mot de code, au départ ?', tag: 'curiosite', fx: { comprehension: 10, set: ['q_code'] }, next: 'impots' },
      ],
    },
    tiroir: {
      phase: 'discussion',
      lines: [
        { s: 'nadia', m: 'pensif', t: 'Dans le deuxième. Sous les fiches de paie.' },
        { s: 'bruno', m: 'rire', t: 'Non mais c’est ça le problème ! À force, quand je dis « on reprend le dossier ce soir ? », elle sort VRAIMENT le dossier.' },
      ],
      next: 'impots',
    },
    impots: {
      phase: 'discussion',
      fx: { clues: ['impots'] },
      lines: [
        { s: 'narr', if: { flag: 'malentendu' }, t: 'Un long silence. Nadia cherche quelque chose à dire. N’importe quoi. Elle trouve ça :' },
        { s: 'nadia', m: 'pensif', if: { flag: 'v_perdus' }, t: 'Comment on s’est perdus ? Dans la paperasse, je crois. Littéralement.' },
        { s: 'nadia', m: 'gene', if: { flag: 'q_code' }, t: 'Pour les enfants, au début. Et puis le mot est resté. Et à force de dire « dossier »… on a fini par faire de la paperasse.' },
        { s: 'nadia', m: 'gene', t: 'On a fait notre déclaration d’impôts trois fois cette année.' },
        { s: 'bruno', m: 'content', t: 'On a été remboursés, cela dit. 340 euros.' },
        { s: 'nadia', m: 'rire', t: 'On est sûrement le couple le mieux déclaré de France.' },
        { s: 'narr', t: 'Ils rient. Ensemble. Puis ils s’en rendent compte, et ils arrêtent. Ensemble aussi.' },
      ],
      choices: [
        { t: 'Vous venez de rire ensemble. Et vous vous êtes arrêtés ensemble.', tag: 'ecoute', fx: { comprehension: 10, relation: 15, count: { nadia: 1, bruno: 1 } }, next: 'rire_ensemble' },
        { t: 'Quand avez-vous arrêté de vous toucher, au juste ?', tag: 'direct', fx: { comprehension: 10, bienEtre: -10, set: ['q_toucher'] }, next: 'toucher' },
        { t: 'Il faudrait programmer un rendez-vous fixe. Le mercredi, par exemple.', tag: 'conseil', fx: { confiance: -5, bienEtre: -5 }, next: 'mercredi' },
        { t: 'Et la taxe foncière, ça se passe comment ?', tag: 'absurde', fx: { patience: -5, bienEtre: 5 }, next: 'fonciere' },
      ],
    },
    fonciere: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'La taxe foncière… On l’a payée deux fois. Par erreur. Enfin. Par « dossier ».' },
        { s: 'nadia', m: 'triste', t: 'On a aussi refait les papiers de la voiture. Et la mutuelle. Bruno a même relu le contrat d’assurance habitation à voix haute. En entier. Au lit.' },
        { s: 'bruno', m: 'gene', t: 'Il y avait une clause sur les dégâts des eaux qui était… assez émouvante.' },
      ],
      choices: [
        { t: 'Le lit est devenu un bureau.', tag: 'ecoute', fx: { comprehension: 10, relation: 5, set: ['q_toucher'] }, next: 'toucher' },
        { t: 'Et en dehors du lit, vous vous touchez encore ?', tag: 'curiosite', fx: { comprehension: 10, set: ['q_toucher'] }, next: 'toucher' },
      ],
    },
    mercredi: {
      phase: 'discussion',
      lines: [
        { s: 'nadia', m: 'colere', t: 'Un rendez-vous fixe. Comme le dentiste. Super.' },
        { s: 'bruno', m: 'triste', t: 'On a essayé. Le samedi. Elle s’est endormie à 21 h 40. J’ai fini la soirée à remplir le formulaire de la taxe d’habitation.' },
        { s: 'nadia', m: 'triste', t: 'Ce n’est pas le jour, le problème. C’est que je me sens… attendue au tournant.' },
      ],
      next: 'toucher',
    },
    bruno_entend: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'Ce que j’entends ? Que c’est moi qui l’ai traînée ici. Ce qui est… techniquement vrai. J’ai pris le rendez-vous sur Doctolib. Avec une alarme.' },
        { s: 'bruno', m: 'triste', t: 'Mais je ne voulais pas un tribunal. Je voulais juste… qu’on arrête de se croiser dans l’entrée.' },
        { s: 'nadia', m: 'pensif', t: 'Tu vois, ça, tu ne me le dis jamais. Tu fais une blague, et on passe à autre chose.' },
      ],
      next: 'blague_bruno',
    },
    bruno_gene: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'gene', t: 'Me gêner ? Moi ? Je dis « appareil reproducteur » devant trente élèves de quatrième tous les ans. Avec un schéma. En couleur.' },
        { s: 'nadia', m: 'pensif', t: 'Devant les élèves, oui. Devant moi, tu dis « dossier », et tu fais une blague.' },
      ],
      next: 'blague_bruno',
    },
    blague_bruno: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'rire', t: 'Moi ? Une blague ? Jamais. Je suis professeur de SVT. Je ne plaisante pas avec les Sciences de la Vie et de la Terre. Surtout la Vie.' },
        { s: 'nadia', m: 'pensif', t: 'Tu vois. Tu fais ça tout le temps. Là, encore.' },
        { s: 'bruno', m: 'gene', t: '…Oui. Bon. D’accord.' },
      ],
      fx: { count: { bruno: 1 } },
      choices: [
        { t: 'Qu’est-ce qui se passerait, Bruno, si vous ne faisiez pas de blague, là ?', tag: 'curiosite', fx: { comprehension: 15 }, next: 'bruno_peur' },
        { t: 'Nadia, ça vous fait quoi, ses blagues ?', tag: 'curiosite', fx: { comprehension: 5, count: { nadia: 1 } }, next: 'nadia_blagues' },
        { t: 'Bruno, il va falloir arrêter de vous cacher derrière l’humour.', tag: 'jugement', fx: { count: { nadia: 2 }, confiance: -10 }, next: 'parti_pris' },
      ],
    },
    nadia_blagues: {
      phase: 'discussion',
      lines: [
        { s: 'nadia', m: 'triste', t: 'Au début, j’adorais. C’est pour ça que je l’ai épousé. Il m’a demandée en mariage avec une coupe transversale de pomme.' },
        { s: 'nadia', m: 'pensif', t: 'Maintenant j’ai l’impression qu’il rit pour ne pas me demander les choses en vrai.' },
        { s: 'bruno', m: 'triste', t: 'Parce que si je demande en vrai et que tu dis non… c’est un non en vrai.' },
      ],
      next: 'bruno_peur',
    },
    bruno_peur: {
      phase: 'exploration',
      fx: { clues: ['blagues'] },
      lines: [
        { s: 'bruno', m: 'pensif', t: 'Si je ne fais pas de blague…' },
        { s: 'narr', t: 'Il ouvre la bouche. Il la referme. Il regarde ses chaussures, qui n’ont rien demandé.' },
        { s: 'bruno', m: 'triste', t: 'Si je ne fais pas de blague, je vais dire que ça fait huit mois que j’ai peur de la toucher. Que chaque fois qu’elle se recule, j’ai l’impression d’être un… un truc encombrant.' },
        { s: 'nadia', m: 'surpris', t: 'Tu as peur de me toucher ?' },
      ],
      choices: [
        { t: '(Laisser ce moment respirer. Ne rien ajouter.)', tag: 'silence', fx: { relation: 15, bienEtre: 10, count: { nadia: 1, bruno: 1 } }, next: 'nadia_recule' },
        { t: 'Nadia, pourquoi vous reculez ?', tag: 'curiosite', fx: { comprehension: 10, count: { nadia: 1 } }, next: 'nadia_recule' },
        { t: 'Bruno, vous voyez bien que ce n’est pas contre vous.', tag: 'conseil', fx: { confiance: -5, count: { nadia: 1 } }, next: 'nadia_recule' },
      ],
    },
    parti_pris: {
      phase: 'discussion',
      lines: [],
      branch: [
        { if: { diff: ['nadia', 'bruno'], min: 3 }, next: 'bruno_ferme' },
        { if: { diff: ['bruno', 'nadia'], min: 3 }, next: 'nadia_ferme' },
      ],
      else: 'parti_pris_doux',
    },
    parti_pris_doux: {
      phase: 'discussion',
      lines: [
        { s: 'bruno', m: 'gene', t: 'Ah. D’accord. Donc c’est à moi de comprendre. Bon. Je… je note.' },
        { s: 'nadia', m: 'pensif', t: 'Ce n’est pas une compétition, Bruno.' },
        { s: 'bruno', m: 'triste', t: 'Je sais. Mais j’ai l’impression d’être à 2–0.' },
      ],
      fx: { relation: -5 },
      next: 'toucher',
    },
    parti_pris_bruno: {
      phase: 'exploration',
      lines: [],
      branch: [{ if: { diff: ['bruno', 'nadia'], min: 2 }, next: 'nadia_ferme' }],
      else: 'reproche',
    },
    reproche: {
      phase: 'exploration',
      lines: [
        { s: 'nadia', m: 'colere', t: 'Besoin de moi. Tout le monde a besoin de moi. Les patients, les enfants, le chat. Et maintenant lui.' },
        { s: 'bruno', m: 'gene', t: 'Je… Ce n’est pas moi qui l’ai dit, c’est la docteure. Mais je le pense un peu. Pardon.' },
        { s: 'nadia', m: 'triste', t: 'Le problème, c’est que je ne sais plus quand il a besoin de moi… ou juste envie d’un câlin.' },
      ],
      fx: { relation: -5 },
      next: 'calin_demande',
    },
    bruno_ferme: {
      phase: 'discussion',
      scene: 'dim',
      lines: [
        { s: 'bruno', m: 'colere', t: 'D’accord. Je vois. Deux contre un. Le méchant, c’est Bruno.' },
        { s: 'narr', t: 'Bruno croise les bras, se cale dans le coin du canapé et fixe l’aquarium avec un intérêt soudain pour les néons bleus.' },
        { s: 'nadia', m: 'gene', t: 'Bruno… Ce n’est pas ce qu’elle a dit.' },
      ],
      fx: { relation: -10, bienEtre: -10, set: ['bruno_vexe'] },
      choices: [
        { t: 'Vous avez raison, Bruno. J’ai pris parti. Ce n’est pas mon rôle.', tag: 'empathie', fx: { confiance: 10, relation: 10, count: { bruno: 3 }, set: ['excuses'] }, next: 'toucher' },
        { t: 'Bruno, regardez Nadia. Elle vient de vous défendre.', tag: 'ecoute', fx: { comprehension: 10, count: { bruno: 2 } }, next: 'defendu' },
      ],
    },
    nadia_ferme: {
      phase: 'discussion',
      scene: 'dim',
      lines: [
        { s: 'nadia', m: 'colere', t: 'Évidemment. Le pauvre Bruno, la méchante Nadia qui rentre fatiguée.' },
        { s: 'narr', t: 'Nadia reboutonne son manteau. Jusqu’en haut. Le message est clair.' },
        { s: 'bruno', m: 'gene', t: 'Nadia, attends… ce n’est pas ce que…' },
      ],
      fx: { relation: -10, bienEtre: -10, set: ['nadia_vexee'] },
      choices: [
        { t: 'Nadia, je suis allée trop vite. Votre fatigue est réelle, et elle compte.', tag: 'empathie', fx: { confiance: 10, relation: 10, count: { nadia: 3 }, set: ['q_calin', 'excuse_nadia'] }, next: 'calin_demande' },
        { t: 'Nadia, Bruno vient d’essayer de vous rattraper. Vous l’avez entendu ?', tag: 'ecoute', if: { not: 'defendu_vu' }, fx: { comprehension: 10, count: { nadia: 2 } }, next: 'defendu' },
        { t: 'Tout à l’heure, Nadia, c’est vous qui défendiez Bruno. Là, c’est lui qui vous rattrape.', tag: 'ecoute', if: { flag: 'defendu_vu' }, fx: { comprehension: 10, relation: 10, count: { nadia: 2 }, set: ['q_calin', 'rattrape'] }, next: 'calin_demande' },
      ],
    },
    defendu: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Un silence. Puis, presque malgré eux, ils se regardent. Pour la première fois depuis le début de la séance.' },
        { s: 'bruno', m: 'pensif', if: { flag: 'bruno_vexe' }, t: 'Tu m’as défendu.' },
        { s: 'nadia', m: 'triste', if: { flag: 'bruno_vexe' }, t: 'Ben oui. T’es mon idiot. Je défends mon idiot.' },
        { s: 'nadia', m: 'pensif', if: { not: 'bruno_vexe' }, t: 'Tu as essayé de me rattraper.' },
        { s: 'bruno', m: 'triste', if: { not: 'bruno_vexe' }, t: 'Ben oui. T’es ma râleuse. Je rattrape ma râleuse.' },
      ],
      fx: { relation: 15, bienEtre: 10, set: ['regard', 'defendu_vu'] },
      next: 'apres_defendu',
    },
    apres_defendu: {
      phase: 'exploration',
      lines: [],
      // si on a déjà parlé des nuits et du toucher, on ne revient pas en arrière
      branch: [{ if: { flag: 'vu_nuit' }, next: 'calin_demande' }],
      else: 'toucher',
    },
    rire_ensemble: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'C’est vrai. On s’est arrêtés pile en même temps. Comme si on n’avait plus le droit.' },
        { s: 'nadia', m: 'triste', t: 'Avant, on riait tout le temps. Au lit, surtout. Il y a eu cette fois avec le sommier, tu te souviens ?' },
        { s: 'bruno', m: 'rire', t: 'Le sommier ! Les voisins ont cru à un tremblement de terre. Ils ont appelé la mairie.' },
        { s: 'nadia', m: 'rire', t: 'Et maintenant, on rit… des impôts.' },
        { s: 'bruno', m: 'triste', t: 'Faut dire qu’on ne se voit plus beaucoup. Depuis que tu es de nuit.' },
      ],
      fx: { set: ['souvenir'], bienEtre: 10 },
      next: 'nuit',
    },
    toucher: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'pensif', if: { flag: 'excuses' }, t: '…Bon. D’accord. J’accepte les excuses. Provisoirement.' },
        { s: 'psy', if: { not: 'q_toucher' }, t: 'Et la tendresse, au quotidien ? Les gestes, le toucher… ça ressemble à quoi, chez vous ?' },
        { s: 'nadia', m: 'pensif', t: 'Le dernier vrai câlin… je ne sais plus. Il y a des bisous. Le matin. Quand je rentre et qu’il part.' },
        { s: 'bruno', m: 'triste', t: 'On se croise dans l’entrée. Elle me dit « bonne nuit » à 7 h du matin, je lui dis « bonne journée » à 7 h du matin. C’est très perturbant pour le chat.' },
      ],
      next: 'nuit',
    },
    nuit: {
      phase: 'exploration',
      fx: { clues: ['nuit'], set: ['vu_nuit'] },
      lines: [
        { s: 'nadia', m: 'triste', t: 'Je travaille de nuit depuis deux ans. Je rentre, la maison se réveille. Je dors, la maison vit. Quand je me lève, tout le monde est fatigué.' },
        { s: 'nadia', m: 'pensif', t: 'Et le week-end, quand on pourrait… je suis en décalage. Mon corps croit qu’il est 3 h du matin un mardi.' },
      ],
      choices: [
        { t: 'Votre corps vit dans un autre fuseau horaire que le sien.', tag: 'ecoute', fx: { comprehension: 10, relation: 5, count: { nadia: 1 }, set: ['q_calin', 'fuseau'] }, next: 'calin_demande' },
        { t: 'Et quand Bruno vous prend dans ses bras, qu’est-ce qui se passe en vous ?', tag: 'curiosite', fx: { comprehension: 15, count: { nadia: 1 }, set: ['q_calin'] }, next: 'calin_demande' },
        { t: 'Il faudrait peut-être changer de service, non ?', tag: 'conseil', fx: { confiance: -10, count: { bruno: 1 } }, next: 'service' },
        { t: 'Nadia, la fatigue n’explique pas tout. Bruno a besoin de vous, lui aussi.', tag: 'jugement', if: { not: 'nadia_vexee' }, fx: { confiance: -5, count: { bruno: 3 } }, next: 'parti_pris_bruno' },
      ],
    },
    service: {
      phase: 'exploration',
      lines: [
        { s: 'nadia', m: 'colere', t: 'Changer de service. Vous savez combien il y a d’infirmières de nuit, dans le coin ? Moi. Et Josiane. Et Josiane part à la retraite.' },
        { s: 'bruno', m: 'gene', t: 'Elle aime son travail. Vraiment. Elle sauve des vies la nuit, et le jour elle… elle sauve la mienne, en fait.' },
        { s: 'nadia', m: 'surpris', t: '…Tu ne me l’avais jamais dit, ça.' },
      ],
      fx: { set: ['regard'], relation: 5 },
      next: 'calin_demande',
    },
    nadia_recule: {
      phase: 'exploration',
      next: 'calin_demande',
      fx: { set: ['q_calin'] },
      lines: [
        { s: 'nadia', m: 'larmes', t: 'Je ne recule pas parce que je ne t’aime pas. Je recule parce que…' },
      ],
    },
    calin_demande: {
      phase: 'exploration',
      fx: { clues: ['calin'] },
      lines: [
        { s: 'nadia', m: 'pensif', if: { flag: 'fuseau' }, t: 'Un autre fuseau horaire… Oui. C’est exactement ça. Et quand il me prend dans ses bras, c’est encore pire.' },
        { s: 'nadia', m: 'triste', if: { flag: 'excuse_nadia' }, t: '…Merci. Elle compte. Mais elle me sert aussi d’excuse, parfois. Je vais vous dire pour quoi.' },
        { s: 'nadia', m: 'pensif', if: { flag: 'rattrape' }, t: '…Oui. Je l’ai entendu. Et c’est justement ça, le problème. Je vais vous expliquer.' },
        { s: 'psy', if: { not: 'q_calin' }, t: 'Nadia, quand Bruno vous prend dans ses bras… qu’est-ce qui se passe, pour vous ?' },
        { s: 'nadia', m: 'triste', t: 'Quand il me prend dans ses bras, je me raidis. Parce que je me dis : ça y est, c’est une demande. Et je suis trop fatiguée pour dire oui. Et je me sens nulle de dire non.' },
        { s: 'nadia', m: 'larmes', t: 'Alors j’évite les câlins. Tous. Même ceux qui ne demandent rien. Et il n’y en a plus aucun.' },
        { s: 'bruno', m: 'surpris', t: 'Mais… certains de mes câlins ne demandaient rien. Je te jure. Certains, c’était juste… des câlins.' },
        { s: 'nadia', m: 'triste', t: 'Comment je pouvais le savoir ? Ils n’étaient pas étiquetés.' },
      ],
      choices: [
        { t: 'Vous avez perdu les câlins qui ne mènent nulle part. Ceux sans enjeu.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, count: { nadia: 1, bruno: 1 }, clues: ['tendresse'] }, next: 'tendresse' },
        { t: 'Bruno, vous pourriez annoncer vos intentions avant chaque câlin ?', tag: 'absurde', fx: { bienEtre: 5, patience: -3 }, next: 'etiquette' },
        { t: 'C’est un cercle vicieux très classique, vous savez.', tag: 'conseil', fx: { comprehension: 5, confiance: 5 }, next: 'classique' },
      ],
    },
    etiquette: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'Annoncer… Genre : « Bonjour, ceci est un câlin sans arrière-pensée, durée estimée : 30 secondes, aucun engagement » ?' },
        { s: 'nadia', m: 'rire', t: 'Avec une petite voix de répondeur ?' },
        { s: 'bruno', m: 'rire', t: '« Pour un câlin simple, tapez 1. Pour un câlin… dossier, tapez 2. Pour parler à une conseillère, restez en ligne. »' },
        { s: 'nadia', m: 'rire', t: 'Je reste en ligne ! Je reste en ligne !' },
      ],
      fx: { bienEtre: 15, relation: 10, set: ['repondeur'], clues: ['tendresse'] },
      next: 'tendresse',
    },
    classique: {
      phase: 'exploration',
      lines: [
        { s: 'bruno', m: 'surpris', t: 'Classique ? On est… classiques ?' },
        { s: 'nadia', m: 'pensif', t: 'C’est rassurant. Et un peu vexant. On pensait être un cas unique au monde.' },
        { s: 'bruno', m: 'content', t: 'On est un cas d’école ! Je vais pouvoir en faire un cours. Chapitre 4 : la reproduction. Non, je plaisante. Je plaisante. Je n’arrête pas, hein.' },
      ],
      fx: { clues: ['tendresse'] },
      next: 'tendresse',
    },
    tendresse: {
      phase: 'conclusion',
      lines: [
        { s: 'narr', t: 'Quelque chose a bougé sur le canapé. La trottinette ne passerait plus. Une bicyclette pliante, à la rigueur.' },
        { s: 'nadia', m: 'pensif', t: 'Alors on fait quoi ? On ne va pas rester dans un dossier toute notre vie.' },
        { s: 'bruno', m: 'neutre', t: 'Docteure, on vous écoute. Pour une fois qu’on écoute la même personne.' },
      ],
      choices: [
        { t: 'Je vous prescris une interdiction : des câlins, oui. Mais interdit d’aller plus loin pendant trois semaines.', tag: 'ecoute', next: 'fin_moratoire' },
        { t: 'Trouvez un nouveau mot. À vous deux. Pas un mot de notaire.', tag: 'curiosite', next: 'fin_mot' },
        { t: 'Un week-end en amoureux, sans les enfants, et tout ira mieux.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_weekend' },
        { t: 'Honnêtement ? Je crois que c’est surtout à Bruno de faire des efforts.', tag: 'jugement', next: 'fin_tribunal' },
      ],
    },
    fin_moratoire: {
      phase: 'conclusion',
      lines: [],
      branch: [
        {
          if: { all: [{ gauge: 'comprehension', min: 50 }, { gauge: 'relation', min: 45 }, { diff: ['nadia', 'bruno'], min: -2, max: 2 }] },
          next: 'moratoire_ok',
        },
      ],
      else: 'moratoire_flou',
    },
    moratoire_ok: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'bruno', m: 'surpris', t: 'Interdit ? On a le droit de se toucher, mais c’est INTERDIT d’aller plus loin ?' },
        { s: 'nadia', m: 'pensif', t: 'Donc… un câlin, c’est juste un câlin. Je n’ai rien à refuser. Rien à négocier.' },
        { s: 'bruno', m: 'rire', t: 'C’est la chose la plus excitante qu’on m’ait dite depuis 2017.' },
        { s: 'nadia', m: 'rire', t: 'Bruno !' },
        { s: 'narr', t: 'Elle a enlevé son manteau. Vous ne l’avez pas vue faire.' },
      ],
      ending: 'moratoire',
    },
    moratoire_flou: {
      phase: 'conclusion',
      lines: [
        { s: 'bruno', m: 'pensif', t: 'D’accord. Câlins autorisés, suite interdite. Je vais faire une affiche.' },
        { s: 'nadia', m: 'gene', t: 'Ne fais pas d’affiche.' },
        { s: 'bruno', m: 'content', t: 'Une petite affiche. Plastifiée. Pour le frigo.' },
      ],
      ending: 'affiche',
    },
    fin_mot: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { any: [{ flag: 'repondeur' }, { flag: 'souvenir' }] }, next: 'mot_trouve' }],
      else: 'mot_debat',
    },
    mot_trouve: {
      phase: 'conclusion',
      lines: [
        { s: 'nadia', m: 'pensif', t: 'Un mot à nous…' },
        { s: 'bruno', m: 'rire', if: { flag: 'souvenir' }, t: '« Tremblement de terre » ? En souvenir du sommier ?' },
        { s: 'nadia', m: 'rire', if: { flag: 'souvenir' }, t: 'Les voisins rappelleraient la mairie.' },
        { s: 'nadia', m: 'rire', if: { flag: 'repondeur' }, t: 'Ou « je reste en ligne ».' },
        { s: 'bruno', m: 'content', if: { flag: 'repondeur' }, t: '« Je reste en ligne. » Oui. Ça, c’est nous.' },
        { s: 'bruno', m: 'pensif', if: { not: 'repondeur' }, t: 'Ou… « je reste en ligne ». Comme au téléphone, quand on n’a pas envie de raccrocher.' },
        { s: 'nadia', m: 'content', if: { not: 'repondeur' }, t: '« Je reste en ligne. » Oui. Ça, c’est nous.' },
      ],
      ending: 'en_ligne',
    },
    mot_debat: {
      phase: 'conclusion',
      lines: [
        { s: 'bruno', m: 'pensif', t: '« Le projet » ? « La réunion » ? « Le comité » ?' },
        { s: 'nadia', m: 'colere', t: 'Ce sont encore des mots de bureau, Bruno !' },
        { s: 'bruno', m: 'surpris', t: '« Le grille-pain » ?' },
        { s: 'narr', t: 'Ils se sont disputés jusqu’à la porte. Puis dans l’escalier. Vous les avez entendus rire sur le parking.' },
      ],
      ending: 'grille_pain',
    },
    fin_weekend: {
      phase: 'conclusion',
      lines: [
        { s: 'bruno', m: 'content', t: 'Un week-end ! Étretat ! Les falaises ! Le vent !' },
        { s: 'nadia', m: 'pensif', t: 'Le décalage horaire. La fatigue. Et toi qui attends, dans une chambre d’hôtel à 140 euros la nuit.' },
        { s: 'bruno', m: 'gene', t: '…On emportera le dossier, au cas où.' },
      ],
      ending: 'etretat',
    },
    fin_tribunal: {
      phase: 'conclusion',
      scene: 'shake',
      lines: [
        { s: 'nadia', m: 'colere', t: 'Pardon ? Vous ne le connaissez pas. Il fait des efforts tous les jours. Il me laisse dormir. Il fait les courses. Il nourrit le chat à MA place.' },
        { s: 'bruno', m: 'colere', t: 'Et elle, elle soigne des gens toute la nuit et elle me laisse le dernier yaourt à la vanille ! Vous savez ce que ça représente, le dernier yaourt à la vanille ?' },
        { s: 'narr', t: 'Ils se lèvent en même temps. Bruno tend la main à Nadia. Nadia la prend. Ils partent, unis, profondément indignés contre vous.' },
      ],
      ending: 'tribunal',
    },
  },
  endings: {
    moratoire: {
      title: 'Le couple est sauvé (enfin presque)',
      kind: 'reussite',
      stars: 3,
      text: [
        'Pendant trois semaines, Nadia et Bruno ont eu le droit de tout, sauf du dossier. Ils se sont tenu la main devant la télé. Ils se sont endormis l’un contre l’autre à 7 h du matin. Bruno a massé les pieds de Nadia en lui lisant… rien. Pas de contrat d’assurance.',
        'Au bout de douze jours, ils ont enfreint l’interdiction. Ils sont revenus en séance avec une tête de lycéens convoqués chez la CPE.',
        'Nadia a dit : « On a désobéi. » Bruno a dit : « Deux fois. » Vous avez noté « progrès considérables » et vous avez fait semblant d’être sévère.',
      ],
      diagnosis: 'Cercle évitement/demande dénoué par une prescription paradoxale (un grand classique de la sexothérapie). Pronostic : excellent. Observance : catastrophique, et c’est tant mieux.',
      invoice: 'Consultation de couple, 100 €. Réglée par Bruno, qui a demandé « est-ce qu’on peut avoir une ordonnance pour l’interdiction ? Pour la montrer aux enfants. »',
      reward: { icon: '📁', name: 'Le dossier (vide)', desc: 'Ils vous l’ont rapporté. Il n’y a plus rien dedans. C’est une excellente nouvelle.' },
    },
    affiche: {
      title: 'Zone câlins sans dossier',
      kind: 'progres',
      stars: 2,
      text: [
        'Bruno a imprimé et plastifié une affiche « ZONE CÂLINS — DOSSIER INTERDIT — 3 SEMAINES » et l’a aimantée sur le frigo.',
        'Les enfants l’ont lue. Le grand a demandé « c’est quoi, le dossier ? » en souriant très fort. Le petit est allé dormir chez un copain.',
        'Mais l’affiche a marché, un peu. Nadia se laisse prendre dans les bras. Elle se raidit encore parfois. Bruno compte les secondes en silence. Ils reviennent dans trois semaines.',
      ],
      diagnosis: 'Bonne prescription, alliance encore fragile. Un des deux s’est senti un peu moins entendu que l’autre. À équilibrer à la prochaine séance.',
      invoice: '100 €. Bruno vous a demandé si vous vouliez une affiche aussi. Vous avez poliment décliné.',
      reward: { icon: '🧲', name: 'L’affiche du frigo', desc: '« ZONE CÂLINS ». Plastifiée. Avec un aimant en forme de rein (Nadia l’a eu au boulot).' },
    },
    en_ligne: {
      title: '« Je reste en ligne »',
      kind: 'reussite',
      stars: 3,
      text: [
        'Ils ont trouvé leur mot. Quand l’un dit « je reste en ligne », l’autre sait que c’est une invitation, et qu’on peut raccrocher sans vexer personne.',
        'Ils l’utilisent aussi pour plein d’autres choses. Pour dire « je t’aime » au téléphone. Pour dire « ne pars pas tout de suite » dans l’entrée, à 7 h du matin.',
        'Les impôts ne sont plus déclarés qu’une seule fois par an. Le centre des finances publiques s’est inquiété.',
      ],
      diagnosis: 'Réappropriation du langage de l’intimité. Le couple a retrouvé un code ludique au lieu d’un code de discrétion. Clin d’œil : c’est exactement le genre de chose qu’on note en supervision en souriant.',
      invoice: '100 €. Sur le chèque, au dos, au crayon : « on reste en ligne ».',
      reward: { icon: '☎️', name: 'Le vieux téléphone à cadran', desc: 'Bruno l’a trouvé dans une brocante. « Pour la salle d’attente. Pour les couples qui restent en ligne. »' },
    },
    grille_pain: {
      title: 'Le grille-pain',
      kind: 'inattendu',
      stars: 2,
      text: [
        'Ils n’ont pas trouvé de mot pendant la séance. Ils en ont débattu dans l’escalier, sur le parking, dans la voiture, et au dîner.',
        'Les enfants ont fini par voter. Le mot retenu est « le grille-pain ». Personne ne sait pourquoi. Tout le monde trouve ça très drôle.',
        'Depuis, quand Bruno demande « on fait des toasts ce soir ? », Nadia éclate de rire. Parfois ça mène quelque part. Parfois à des toasts. Les deux leur vont.',
      ],
      diagnosis: 'Le contenu importe moins que le processus : ils ont recommencé à se disputer pour rire. C’est le meilleur signe clinique de la journée.',
      invoice: '100 €, en espèces. Plus un pot de confiture d’abricot « pour les toasts ».',
      reward: { icon: '🍞', name: 'Le grille-pain', desc: 'Un vieux grille-pain chromé. Ne pas demander. Vraiment.' },
    },
    etretat: {
      title: 'Taxe foncière à Étretat',
      kind: 'rate',
      stars: 0,
      text: [
        'Nadia et Bruno sont partis deux jours à Étretat. Ils ont vu les falaises. Il a plu. Nadia a dormi quatorze heures d’affilée, son corps croyant être un mardi de garde.',
        'Le dimanche soir, dans la chambre d’hôtel, Bruno a sorti… la taxe foncière. Par réflexe. Ils l’ont remplie en silence, avec la mer en fond.',
        'Ils sont rentrés reposés, bronzés, et toujours aussi loin l’un de l’autre. Mais très à jour administrativement.',
      ],
      diagnosis: 'Solution magique prescrite avant d’avoir compris le mécanisme. Le problème a pris le train avec eux, en première classe.',
      invoice: '100 €. Et une carte postale d’Étretat : « Merci pour le conseil. Il a plu. »',
      reward: { icon: '🏖️', name: 'La carte postale d’Étretat', desc: 'Une falaise, un ciel gris. Au dos : « Taxe foncière OK. »' },
    },
    tribunal: {
      title: 'Ce n’est pas vous, c’est moi',
      kind: 'gene',
      stars: 1,
      text: [
        'Nadia et Bruno sont repartis main dans la main, outrés, en vous trouvant « franchement partiale » et « pas très au courant de ce qu’est un yaourt à la vanille ».',
        'Dans la voiture, ils ont parlé pendant une heure. De vous, surtout. Puis d’eux. Puis du dernier yaourt.',
        'Paradoxalement, c’est la première fois depuis huit mois qu’ils se tiennent la main. Ils ne reviendront pas. Ils vous ont laissé un avis très sévère, et ils ont rangé le dossier.',
      ],
      diagnosis: 'Alliance thérapeutique détruite, alliance conjugale restaurée. Vous avez servi d’ennemi commun. Cela ne s’enseigne pas, et heureusement.',
      invoice: '100 €. Le chèque est signé si fort qu’il a traversé le papier.',
      reward: { icon: '🍦', name: 'Le dernier yaourt à la vanille', desc: 'Bruno l’a déposé à l’accueil, avec un mot : « Pour que vous compreniez. »' },
    },
  },
}
