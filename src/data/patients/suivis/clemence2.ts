import type { Patient } from '../../../engine/types'
import { clemence } from '../clemence'

/**
 * CLÉMENCE — Séance de suivi (semaine 2)
 * Hugo l'a demandée en mariage. Elle a dit « oui, sous réserve de validation du rétroplanning ».
 * Elle a déjà un Gantt de 214 tâches. Le vrai sujet : elle a peur de ce qu'elle ne peut pas prévoir,
 * et un mariage, c'est un engagement envers l'imprévisible.
 */
export const clemence2: Patient = {
  id: 'clemence2',
  suiteDe: 'clemence',
  name: 'Clémence Agendat',
  age: '34 ans',
  job: 'Cheffe de projet',
  archetype: 'Séance de suivi',
  motif: '« Demande un créneau en urgence. Objet du mail : “Demande en mariage — gestion de crise”. »',
  difficulty: 2,
  file: [
    'Deuxième rendez-vous. Hugo l’a demandée en mariage le soir du Nouvel An.',
    'Elle a envoyé un mail de préparation avec une pièce jointe de 46 pages : « Mariage — Rétroplanning v3 ».',
  ],
  characters: clemence.characters,
  decor: { time: 'aprem', accent: '#C9A227', seat: 'fauteuil', props: ['agenda'] },
  startGauges: { confiance: 45, bienEtre: 30, relation: 40 },
  clues: {
    demande: 'Hugo a fait sa demande le 31 décembre à 23 h 58. Elle a dit « oui, sous réserve ».',
    gantt: 'Le rétroplanning du mariage compte 214 tâches et 3 jalons critiques.',
    imprevu: 'Ce qui l’effraie : « pour toujours », ça ne se planifie pas.',
    parents: 'Le mariage de ses parents était « parfaitement organisé ». Ils ont divorcé quand elle avait dix ans.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Clémence est de retour. Le rétroplanning est passé à la version 4. Elle dit que la version 3 était « trop rigide ». La version 4 fait 52 pages.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_surprise' }, t: 'Clémence entre à 14 h 02. Deux minutes de retard. Elle ne s’excuse pas. Puis elle s’excuse quand même, un peu. Les vieilles habitudes.' },
        { s: 'narr', if: { flag: 's1_creneau' }, t: 'Clémence entre. Dans son agenda ouvert, on aperçoit le rectangle blanc du jeudi. Il y a écrit dedans, au crayon : « ? ». C’est un énorme progrès.' },
        { s: 'narr', if: { flag: 's1_tableur' }, t: 'Clémence entre avec sa clé USB. Le tableur « Choses que je ne contrôle pas » a un nouvel onglet. Il s’appelle « Hugo (2) ».' },
        { s: 'narr', if: { flag: 's1_agenda' }, t: 'Clémence entre à 14 h 00 et 0 seconde. Bien sûr. Elle a bloqué ce créneau en 2024. Elle a l’air, pour la première fois, complètement débordée.' },
        { s: 'narr', if: { flag: 's1_feedback' }, t: 'Clémence entre et vous tend une feuille : « Suivi du plan d’amélioration ». Vous êtes passée de 3 à 3,5 étoiles. Elle a l’air sincèrement contente pour vous.' },
        { s: 'narr', if: { flag: 's1_fenetre' }, t: 'Clémence entre. Sans agenda. Elle a un carnet tout neuf, vierge, qu’elle tient comme une grenade dégoupillée.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Clémence entre et dépose sur la table un ordre du jour. Ligne 1 : « Vérifier que la psy va mieux ». Elle est très prévenante, à sa façon.' },
        { s: 'clemence', m: 'panique', t: 'Hugo m’a demandée en mariage. Le 31 décembre. À 23 h 58. Sans prévenir. Sans ordre du jour. Il avait juste une bague et des larmes.' },
        { s: 'clemence', m: 'gene', t: 'J’ai dit oui. Enfin, j’ai dit : « Oui, sous réserve de validation du rétroplanning. » Il a ri. Puis il a vu que je ne riais pas.' },
      ],
      fx: { clues: ['demande'] },
      choices: [
        { t: 'Félicitations ! Et ce « sous réserve », qu’est-ce qu’il réserve ?', tag: 'curiosite', fx: { comprehension: 15, relation: 5 }, next: 'reserve' },
        { t: 'Montrez-moi ce rétroplanning.', tag: 'curiosite', fx: { comprehension: 5, set: ['vu_gantt'] }, next: 'gantt' },
        { t: 'Vous avez l’air paniquée, pour quelqu’un qui a dit oui.', tag: 'ecoute', fx: { comprehension: 10, relation: 10 }, next: 'reserve' },
      ],
    },
    gantt: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Elle ouvre son ordinateur. 214 tâches. Trois jalons critiques : « Choix de la salle », « Validation du traiteur », « Dire oui (devant témoins) ». Le dernier est en rouge.' },
        { s: 'clemence', m: 'neutre', t: 'Tout est sous contrôle. Sauf la ligne 214. « Être heureux pour toujours. » Je n’arrive pas à lui attribuer une durée.' },
      ],
      fx: { clues: ['gantt'] },
      choices: [
        { t: '« Pour toujours », ça ne se planifie pas. C’est ça qui vous fait peur ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10 }, next: 'toujours' },
        { t: 'Mettez « 50 ans », c’est une bonne estimation.', tag: 'absurde', fx: { bienEtre: 5, comprehension: -5 }, next: 'toujours' },
      ],
    },
    reserve: {
      phase: 'discussion',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Ce qu’il réserve… Je ne sais pas. J’ai dit ça par réflexe. Comme quand je signe un contrat. On ne signe rien sans lire les conditions générales.' },
        { s: 'clemence', m: 'triste', t: 'Sauf qu’un mariage, il n’y a pas de conditions générales. On s’engage sur… quoi ? Sur l’avenir ? Personne n’a jamais vu l’avenir. Je n’ai aucune donnée.' },
      ],
      next: 'toujours',
    },
    toujours: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Mes parents avaient un mariage parfaitement organisé. Mon père avait tout prévu, au quart d’heure. Les photos sont magnifiques.' },
        { s: 'clemence', m: 'triste', t: 'Ils ont divorcé quand j’avais dix ans. Ma mère a dit : « On avait tout prévu, sauf nous. »' },
        { s: 'narr', t: 'Elle range très soigneusement son stylo dans la spirale de son carnet. Puis elle le ressort. Puis elle le range.' },
      ],
      fx: { clues: ['parents', 'imprevu'] },
      choices: [
        { t: 'Alors vous planifiez tout, pour ne pas finir comme eux.', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['parents'] }, next: 'hugo' },
        { t: 'Ça a dû être difficile, à dix ans, de voir tout ça s’écrouler.', tag: 'empathie', fx: { relation: 15, bienEtre: 5, set: ['dix_ans'] }, next: 'hugo' },
        { t: 'Vous n’êtes pas vos parents. Ça n’a rien à voir.', tag: 'conseil', fx: { confiance: -5 }, next: 'hugo' },
      ],
    },
    hugo: {
      phase: 'exploration',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Hugo, lui, il n’a rien prévu. Il a improvisé la demande. Il a oublié de réserver le restaurant, on a mangé des chips sur le balcon. Il a dit que c’était « exactement comme il fallait ».' },
        { s: 'clemence', m: 'surpris', t: 'Et le pire… c’est que c’était le plus beau moment de ma vie. Il n’y avait aucun planning. Je ne comprends pas comment c’est possible.' },
      ],
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'clemence', m: 'neutre', t: 'Bon. Point 5 de mon ordre du jour : plan d’action. Qu’est-ce que je fais ? Et ne me dites pas « lâchez prise », je n’ai pas de procédure pour ça.' }],
      choices: [
        { t: 'Gardez le rétroplanning pour la fête. Mais rayez la ligne 214. Celle-là, vous la vivrez à deux, sans planning.', tag: 'ecoute', next: 'fin_oui_b' },
        { t: 'Confiez une partie du mariage à Hugo. Une seule. Et ne la vérifiez pas.', tag: 'direct', next: 'fin_oui_b' },
        { t: 'Ajoutez un plan B et un plan C. Comme ça, plus aucun risque.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_planc' },
      ],
    },
    fin_oui_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ gauge: 'comprehension', min: 40 }, { any: [{ flag: 'parents' }, { flag: 'dix_ans' }] }] }, next: 'fin_oui' }],
      else: 'fin_hugo',
    },
    fin_oui: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'clemence', m: 'pensif', t: 'Rayer la ligne 214. Ne pas la planifier. La vivre.' },
        { s: 'narr', t: 'Elle prend son stylo et raye la ligne. D’un trait. Puis elle regarde le trait, surprise, comme si quelqu’un d’autre l’avait tracé.' },
        { s: 'clemence', m: 'content', t: 'Je vais rappeler Hugo. Pour lui dire oui. Sans réserve. Enfin… avec une toute petite réserve. Le traiteur, je m’en occupe.' },
      ],
      ending: 'oui',
    },
    fin_hugo: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'gene', t: 'Confier une partie à Hugo. Sans vérifier. Bon. Je vais lui confier… les dragées. C’est un risque mesuré.' },
        { s: 'clemence', m: 'pensif', t: 'Je ne vérifierai pas. Je vais très mal dormir. Mais je ne vérifierai pas.' },
      ],
      ending: 'dragees',
    },
    fin_planc: {
      phase: 'conclusion',
      lines: [
        { s: 'clemence', m: 'content', t: 'Un plan B et un plan C ! Mais oui ! Et un plan D en cas de pluie. Merci, docteure, je me sens beaucoup mieux.' },
        { s: 'narr', t: 'Elle repart en tapant sur son téléphone. Le rétroplanning va passer à 400 tâches. Quelque part, Hugo regarde le plafond, et il ne sourit plus.' },
      ],
      ending: 'planc',
    },
  },
  endings: {
    oui: {
      title: 'Ligne 214 : rayée',
      kind: 'reussite',
      stars: 3,
      text: [
        'Clémence a rappelé Hugo depuis le parking. Elle a dit : « Oui. Sans réserve. » Hugo a fait tomber son téléphone dans la gamelle du chat.',
        'Le mariage aura lieu en juin. Le rétroplanning existe toujours, pour la salle et le traiteur. Mais la ligne 214 est rayée. À la place, Hugo a écrit au feutre : « On verra. » Elle l’a laissée.',
        'Elle a invité ses deux parents. Séparément. Ils viendront. Ce n’est pas au planning.',
      ],
      diagnosis: 'Lien enfin fait entre le contrôle et la peur héritée du divorce parental. L’engagement n’est plus vécu comme un projet à risque, mais comme une aventure à deux. Très beau travail.',
      invoice: '60 €. Plus un faire-part, en avant-première. Vous êtes invitée. Au dos : « Tenue : celle que vous voulez. (Non planifiée.) »',
      reward: { icon: '💍', name: 'Le faire-part', desc: 'Juin. Lieu : à confirmer. Heure : « vers 15 h, on verra ». Signé Clémence et Hugo.' },
    },
    dragees: {
      title: 'Les dragées de la confiance',
      kind: 'progres',
      stars: 2,
      text: [
        'Clémence a confié les dragées à Hugo. Elle n’a pas vérifié. Elle a fait trois nuits blanches.',
        'Hugo a choisi des dragées… bleu fluo. Elle a failli s’évanouir. Puis elle a ri, longtemps. Les invités vont adorer, ou détester. Elle a décidé que ce n’était pas son problème.',
        'C’est la première fois qu’elle laisse une décision se prendre sans elle. Elle en parle comme d’un saut à l’élastique.',
      ],
      diagnosis: 'Expérience concrète de lâcher-prise, limitée mais réussie. La peur de fond (le divorce des parents) reste à explorer.',
      invoice: '60 €. Avec une dragée bleu fluo. « Pour que vous voyiez à quoi je me suis exposée. »',
      reward: { icon: '🍬', name: 'La dragée bleu fluo', desc: 'Elle brille légèrement dans le noir. Hugo dit que c’est « festif ».' },
    },
    planc: {
      title: 'Plan D en cas de pluie',
      kind: 'rate',
      stars: 0,
      text: [
        'Le rétroplanning compte désormais 412 tâches, trois plans alternatifs et un plan D en cas de pluie, de grève, ou de chute de météorite.',
        'Hugo a demandé, un soir : « Et si on se mariait juste, toi et moi, à la mairie, un mardi ? » Clémence a ajouté « mairie mardi » au plan E.',
        'Le mariage aura lieu. Il sera parfait. Clémence a très peur qu’il le soit trop.',
      ],
      diagnosis: 'Renforcement du contrôle comme réponse à l’angoisse. La séance a donné des outils à la peur au lieu de l’écouter.',
      invoice: '60 €. Réglés par virement programmé, avec trois rappels automatiques.',
      reward: { icon: '📊', name: 'Le rétroplanning v7', desc: '412 tâches. Ligne 214 toujours là, en rouge. Elle clignote.' },
    },
  },
}
