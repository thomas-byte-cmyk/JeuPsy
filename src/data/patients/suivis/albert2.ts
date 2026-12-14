import type { Patient } from '../../../engine/types'
import { albert } from '../albert'

/**
 * ALBERT — Séance de suivi (semaine 2)
 * Sa fille Martine lui propose de venir habiter près d'elle, à Grenoble, dans une résidence « très bien ».
 * Il a fait une liste de ce qu'il perdrait : le balcon, le pigeon, la boulangerie Mercier, le banc d'Odette.
 * Il n'y a pas de bonne réponse à sa place. Il faut l'aider à distinguer partir d'Odette et partir de la ville,
 * et à le dire à sa fille, plutôt que « ça va ».
 */
export const albert2: Patient = {
  id: 'albert2',
  suiteDe: 'albert',
  name: 'Albert Fougerolles',
  age: '79 ans',
  job: 'Aiguilleur SNCF à la retraite',
  archetype: 'Séance de suivi',
  motif: '« Une décision à prendre. A précisé : “Pas pour le pigeon. Enfin, un peu pour le pigeon.” »',
  difficulty: 2,
  file: ['Deuxième rendez-vous. Arrivé à 16 h 40 pour 17 h 00. Il dit qu’il a « vingt minutes d’avance, comme un bon omnibus ».'],
  characters: albert.characters,
  decor: { time: 'soir', accent: '#6B8FB5', seat: 'fauteuil', props: ['pigeon'] },
  startGauges: { confiance: 40, bienEtre: 30, relation: 40 },
  clues: {
    grenoble: 'Sa fille Martine lui propose de venir vivre près d’elle, à Grenoble, dans une résidence.',
    liste: 'Il a fait la liste de ce qu’il perdrait : le balcon, le pigeon, la brioche de chez Mercier, le banc d’Odette.',
    trahir: 'Partir, pour lui, c’est laisser Odette toute seule ici.',
    sylvie: 'Il n’a pas répondu à Martine. Il lui a dit « je vais réfléchir », ce qui chez lui veut dire « ça va ».',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Albert est de retour. Il a gardé son manteau. Il dit qu’il ne restera pas longtemps. Il l’enlève au bout de trois minutes.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_voyageur' }, t: 'Albert entre. Il a une photo de ses petits-enfants sur le balcon, en train de nourrir le pigeon. Il la montre sans rien dire. Il sourit sous la moustache.' },
        { s: 'narr', if: { flag: 's1_progres' }, t: 'Albert entre. Il dit que les volets de la chambre sont ouverts, maintenant. « Le matin seulement. Faut pas exagérer. »' },
        { s: 'narr', if: { flag: 's1_odette' }, t: 'Albert entre. Il précise que « Odette » — le pigeon — l’a accompagné jusqu’à l’arrêt de bus. Il n’a pas voulu monter. « Elle n’a jamais aimé le bus. »' },
        { s: 'narr', if: { flag: 's1_deratiseur' }, t: 'Albert entre. Vous ne pensiez pas le revoir. Il pose sur la table une brioche de chez Mercier, rue de la République. « C’est pour vous. Pas pour les pigeons. »' },
        { s: 'narr', if: { flag: 's1_ferme' }, t: 'Albert entre. Il dit que son médecin a « insisté ». Puis il ajoute, plus bas : « Et le pigeon aussi, à sa façon. » Il s’assoit au bord du fauteuil.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Albert entre. Il regarde l’horloge, puis vous. « Vous avez meilleure mine que la dernière fois. Moi aussi, paraît-il. »' },
        { s: 'albert', m: 'neutre', t: 'Ma fille veut que je vienne habiter à Grenoble. Près de chez elle. Il y a une résidence « très bien ». Avec une salle de gym. Je ne sais pas ce que je ferais dans une salle de gym.' },
        { s: 'albert', m: 'pensif', t: 'J’ai fait une liste. De ce que je perdrais.' },
      ],
      fx: { clues: ['grenoble'] },
      choices: [
        { t: 'Lisez-moi votre liste.', tag: 'curiosite', fx: { relation: 10, set: ['lu_liste'] }, next: 'liste' },
        { t: 'Et vous, qu’est-ce que vous avez envie de faire ?', tag: 'ecoute', fx: { comprehension: 10 }, next: 'envie' },
        { t: 'À votre âge, être près de sa famille, c’est le plus raisonnable.', tag: 'jugement', fx: { confiance: -15, relation: -10, set: ['raisonnable'] }, next: 'envie' },
      ],
    },
    liste: {
      phase: 'discussion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Un : le balcon. Deux : le pigeon. Trois : la brioche de chez Mercier. Quatre : le banc du square, celui d’Odette. Cinq : le passage à niveau, je l’entends de la cuisine.' },
        { s: 'albert', m: 'triste', t: 'Et il n’y a pas de six. J’ai essayé de faire une liste de ce que je gagnerais. J’ai écrit « Martine ». Puis je me suis arrêté. Ça faisait déjà beaucoup.' },
      ],
      fx: { clues: ['liste'] },
      next: 'envie',
    },
    envie: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'pensif', t: 'Ce que j’ai envie… Je n’ai pas l’habitude qu’on me demande ça. Odette décidait. Moi, je râlais, et puis je faisais.' },
        { s: 'albert', m: 'triste', t: 'Si je pars… elle reste ici, Odette. Au cimetière, au banc, au balcon. Je la laisserais toute seule. Cinquante-quatre ans, et je partirais à Grenoble faire de la gym.' },
      ],
      fx: { clues: ['trahir'] },
      choices: [
        { t: 'Vous avez peur de l’abandonner. Mais est-ce qu’Odette est dans un lieu, ou en vous ?', tag: 'empathie', fx: { comprehension: 15, relation: 10, set: ['en_vous'] }, next: 'odette_dit' },
        { t: 'Qu’est-ce qu’elle vous dirait, Odette, si elle vous entendait ?', tag: 'curiosite', fx: { comprehension: 10, bienEtre: 10, set: ['odette_parle'] }, next: 'odette_dit' },
        { t: 'Le pigeon trouvera quelqu’un d’autre, vous savez.', tag: 'absurde', fx: { bienEtre: -5, confiance: -5 }, next: 'odette_dit' },
      ],
    },
    odette_dit: {
      phase: 'exploration',
      lines: [
        { s: 'albert', m: 'rire', if: { flag: 'odette_parle' }, t: 'Elle me dirait : « Albert, tu ne vas pas rester planté sur ce balcon à parler à un pigeon jusqu’à cent ans. » Puis elle se retournerait, et elle dirait au pigeon : « Toi, tais-toi. »' },
        { s: 'albert', m: 'pensif', if: { flag: 'en_vous' }, t: 'En moi… Je l’entends râler quand je mets trop de sel. Ça, ça viendrait à Grenoble, je suppose. Le sel, il y en a partout.' },
        { s: 'albert', m: 'neutre', t: 'Martine, je ne lui ai pas répondu. Je lui ai dit « je vais réfléchir ». Chez moi, ça veut dire « ça va ». Elle le sait. Elle a raccroché triste.' },
      ],
      fx: { clues: ['sylvie'] },
      choices: [
        { t: 'Et si vous lui disiez tout ça, à Martine ? La liste, la peur, le sel.', tag: 'direct', fx: { confiance: 10, relation: 10, set: ['dire_sylvie'] }, next: 'conclusion' },
        { t: 'Il n’y a pas d’urgence. Vous avez le droit de ne pas décider tout de suite.', tag: 'empathie', fx: { bienEtre: 10, set: ['pas_urgence'] }, next: 'conclusion' },
        { t: '…', tag: 'silence', fx: { comprehension: 5 }, next: 'silence_train' },
      ],
    },
    silence_train: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Vous laissez le silence s’installer. Au loin, on entend un train. Albert lève un doigt. « Le 17 h 12. Pour Lyon. Trois minutes de retard. » Puis il pleure un peu, très discrètement, dans un mouchoir à carreaux.' },
        { s: 'albert', m: 'triste', t: 'Odette disait que j’étais réglé comme une gare. Une gare, ça ne déménage pas, docteure.' },
      ],
      fx: { bienEtre: 10, relation: 10, set: ['pleure'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'albert', m: 'pensif', t: 'Alors ? Je fais quoi ? Ne me dites pas « c’est vous qui voyez ». Je ne vois plus très bien, à mon âge.' }],
      choices: [
        { t: 'Appelez Martine dimanche. Dites-lui la vérité : vous ne savez pas, et pourquoi. Décidez à deux.', tag: 'direct', next: 'fin_sylvie_b' },
        { t: 'Allez passer une semaine à Grenoble pour essayer. Le pigeon gardera le balcon.', tag: 'conseil', next: 'fin_essai' },
        { t: 'Restez chez vous. Ici, au moins, vous avez vos repères.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_volets' },
      ],
    },
    fin_sylvie_b: {
      phase: 'conclusion',
      lines: [],
      branch: [
        { if: { all: [{ any: [{ flag: 'dire_sylvie' }, { flag: 'pleure' }, { flag: 'en_vous' }] }, { gauge: 'confiance', min: 45 }] }, next: 'fin_sylvie' },
      ],
      else: 'fin_essai',
    },
    fin_sylvie: {
      phase: 'conclusion',
      scene: 'pigeon',
      lines: [
        { s: 'albert', m: 'pensif', t: 'Dire la vérité. Pas « ça va ». « Je ne sais pas, j’ai peur de laisser ta mère. » C’est ça ?' },
        { s: 'albert', m: 'content', t: 'Elle va pleurer. Moi aussi. On sera deux, au moins. Odette aurait dit : « Enfin. »' },
      ],
      ending: 'sylvie',
    },
    fin_essai: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Une semaine d’essai. Comme une ligne qu’on teste avant de l’ouvrir au public. Ça, je comprends.' },
        { s: 'albert', m: 'pensif', t: 'Je demanderai à la voisine de nourrir le pigeon. Brioche de chez Mercier, pas de pain de mie. Je lui écrirai.' },
      ],
      ending: 'essai',
    },
    fin_volets: {
      phase: 'conclusion',
      lines: [
        { s: 'albert', m: 'neutre', t: 'Mes repères. Oui. Vous avez raison. Je dirai à Martine que ça va.' },
        { s: 'narr', t: 'Il remet son manteau, le boutonne jusqu’en haut. « Ça va. » Vous savez exactement ce que ça veut dire, maintenant. Lui aussi.' },
      ],
      ending: 'volets',
    },
  },
  endings: {
    sylvie: {
      title: 'Le dimanche de la vérité',
      kind: 'reussite',
      stars: 3,
      text: [
        'Dimanche, quand Martine a appelé, Albert a dit : « Ça ne va pas. J’ai peur de laisser ta mère toute seule ici. » Il y a eu un très long silence. Puis Martine a dit : « Moi aussi, papa. C’est pour ça que je voulais que tu viennes. »',
        'Ils ont décidé ensemble : il reste à Pouilly pour l’instant, il vient à Grenoble un week-end par mois, et Martine vient le mois d’après. Le train, il connaît. Il commente chaque gare. Ses petits-enfants connaissent maintenant toute la ligne.',
        'Le pigeon a eu des petits au printemps. Albert dit que c’est « la preuve qu’on peut refaire sa vie, même à un âge avancé ». Le pigeon a deux ans.',
      ],
      diagnosis: 'Le deuil n’est plus porté en silence : il est partagé avec sa fille. La décision n’est plus une trahison, c’est un arrangement. Très bel aboutissement.',
      invoice: '60 €. Payés en pièces de deux euros, rangées par année. « Celle de 2001, c’était l’année du voyage à Vichy. »',
      reward: { icon: '🎫', name: 'Le billet Roanne–Grenoble', desc: 'Un billet composté, avec au dos l’écriture d’Albert : « 1er dimanche du mois. Ne pas oublier la brioche. »' },
    },
    essai: {
      title: 'Une semaine à l’essai',
      kind: 'progres',
      stars: 2,
      text: [
        'Albert est parti une semaine à Grenoble. Il a trouvé la résidence « très bien, mais trop propre ». Il a essayé la salle de gym : il a fait un kilomètre de vélo d’appartement, en annonçant les gares imaginaires à voix haute.',
        'Il est rentré à Pouilly en disant qu’il ne savait toujours pas. Mais il l’a dit à Martine, au lieu de dire « ça va ». C’est déjà beaucoup.',
        'La voisine a nourri le pigeon au pain de mie. Le pigeon a boudé trois jours. Albert a dit : « Il a du caractère. Il tient ça de quelqu’un. »',
      ],
      diagnosis: 'Expérimentation prudente. La décision est différée, mais la communication avec la fille est ouverte. Le deuil avance à son rythme.',
      invoice: '60 €. Plus une carte postale du Vercors, « pour la salle d’attente ». Elle représente une gare.',
      reward: { icon: '🚲', name: 'Le podomètre de la résidence', desc: 'Offert à l’accueil. Il indique 1 km. Albert l’a gardé sur ce chiffre, « en souvenir ».' },
    },
    volets: {
      title: 'Ça va',
      kind: 'rate',
      stars: 0,
      text: [
        'Albert a dit à Martine que ça allait, et qu’il restait. Martine a dit « d’accord, papa ». Elle n’a pas insisté. Elle n’a pas rappelé le dimanche suivant non plus. Elle a cru qu’il ne voulait pas d’elle.',
        'Albert continue de nourrir le pigeon. Il lui parle de Martine, maintenant. Le pigeon écoute, c’est son grand talent.',
        'Les volets de la chambre se sont refermés en février. Personne n’a demandé pourquoi.',
      ],
      diagnosis: 'Le conseil a validé l’évitement. « Garder ses repères » a servi d’alibi au silence. La relation avec la fille s’est éloignée, alors qu’elle était la vraie question.',
      invoice: '60 €. Réglés en un seul billet. Sans un mot sur Odette, pour la première fois.',
      reward: { icon: '🪟', name: 'La poignée de volet', desc: 'Une vieille poignée en fer, trouvée dans votre boîte aux lettres. Il n’y avait pas de mot. Il n’y en avait pas besoin.' },
    },
  },
}
