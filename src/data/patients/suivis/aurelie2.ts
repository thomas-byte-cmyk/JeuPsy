import type { Patient } from '../../../engine/types'
import { aurelie } from '../aurelie'

/**
 * AURÉLIE — Séance de suivi (semaine 2)
 * On lui propose un poste de cheffe comptable, à temps plein. Elle en a très envie, et elle se sent
 * monstrueuse d'en avoir envie. Sa mère lui a dit : « Moi, je ne vous ai jamais confiés à personne. »
 * Il faut l'aider à entendre son envie comme légitime, et à décider avec Mathieu, pas contre elle-même.
 */
export const aurelie2: Patient = {
  id: 'aurelie2',
  suiteDe: 'aurelie',
  name: 'Aurélie Chassagne',
  age: '36 ans',
  job: 'Assistante comptable (mi-temps)',
  archetype: 'Séance de suivi',
  motif: '« Demande un rendez-vous. A précisé : “C’est une bonne nouvelle. C’est pour ça que je vais mal.” »',
  difficulty: 1,
  file: ['Deuxième rendez-vous. Elle est arrivée à l’heure, sans tache de compote. Elle en paraît presque désorientée.'],
  characters: aurelie.characters,
  decor: { time: 'aprem', accent: '#E29578', seat: 'fauteuil', props: [] },
  startGauges: { confiance: 45, bienEtre: 30, relation: 40 },
  clues: {
    poste: 'On lui propose un poste de cheffe comptable, à temps plein. Elle en rêve depuis dix ans.',
    mere: 'Sa mère lui a dit : « Moi, je ne vous ai jamais confiés à personne. »',
    envie: 'Elle a envie du poste. C’est l’envie elle-même qui la fait culpabiliser.',
    mathieu: 'Mathieu, lui, a dit « fonce ». Elle ne l’a pas cru.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Aurélie est de retour. Elle a un tableur imprimé : « Poste — pour / contre ». La colonne « pour » est plus longue. C’est bien ça le problème, dit-elle.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_liste' }, t: 'Aurélie entre. Elle a l’air reposée. Elle dit que Mathieu a pris rendez-vous pour le vaccin de Jules tout seul, et qu’elle a pleuré. Comme prévu.' },
        { s: 'narr', if: { flag: 's1_pause' }, t: 'Aurélie entre. Elle a gardé son « jeudi d’Aurélie ». Et elle a pris ce mardi en plus, rien que pour venir ici. Elle trouve ça un peu absurde, et assez réjouissant.' },
        { s: 'narr', if: { flag: 's1_voiture' }, t: 'Aurélie entre. Elle dit qu’elle en est à douze minutes dans la voiture, avec de la musique. Le voisin lui a prêté des câbles de démarrage, « au cas où ».' },
        { s: 'narr', if: { flag: 's1_planning' }, t: 'Aurélie entre. Elle dit qu’elle a abandonné les quinze conseils au bout de quatre jours. Elle s’attend à ce que vous la grondiez. Vous ne la grondez pas. Elle a l’air soulagée.' },
        { s: 'narr', if: { flag: 's1_fuite' }, t: 'Aurélie entre, prudemment. Elle a hésité à revenir. Elle a ramené le dinosaure. Elle le pose sur la table basse, comme un drapeau blanc.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Aurélie entre et vous tend un cookie. « Vous aviez l’air fatiguée, la dernière fois. » Les rôles s’inversent, un peu.' },
        { s: 'aurelie', m: 'gene', t: 'Alors. On m’a proposé un poste. Cheffe comptable. Temps plein. Avec une équipe, un bureau à moi, une plante à moi. J’en rêve depuis dix ans.' },
        { s: 'aurelie', m: 'larmes', t: 'Et je me sens horrible. Parce que j’en ai envie. Vous vous rendez compte ? J’ai envie de passer plus de temps loin de mes enfants. Quelle mère a envie de ça ?' },
      ],
      fx: { clues: ['poste', 'envie'] },
      choices: [
        { t: 'Vous en rêvez depuis dix ans. Parlez-moi de ce rêve.', tag: 'curiosite', fx: { comprehension: 10, relation: 10, set: ['reve'] }, next: 'reve' },
        { t: '« Quelle mère a envie de ça ? » D’où vient cette phrase ?', tag: 'ecoute', fx: { comprehension: 15 }, next: 'mere' },
        { t: 'Vos enfants passent avant tout. Refusez, vous serez plus sereine.', tag: 'jugement', fx: { confiance: -15, bienEtre: -10 }, next: 'fin_refus' },
      ],
    },
    reve: {
      phase: 'discussion',
      lines: [
        { s: 'aurelie', m: 'content', t: 'J’adore les chiffres. Je sais, c’est bizarre. Quand un bilan tombe juste, au centime près, j’ai l’impression que le monde est en ordre. Et je suis douée. Vraiment.' },
        { s: 'aurelie', m: 'pensif', t: 'Avant les enfants, je voulais devenir cheffe comptable. Puis il y a eu Léna, puis Noé, puis Jules. Et j’ai rangé ça. Dans un tiroir. Sous les bodies taille 3 mois.' },
      ],
      next: 'mere',
    },
    mere: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'triste', t: 'Ma mère. Quand je lui ai annoncé le poste, elle a dit : « Moi, je ne vous ai jamais confiés à personne. » Avec un sourire. Elle n’a rien dit d’autre. Elle n’avait pas besoin.' },
        { s: 'aurelie', m: 'pensif', t: 'Elle a été mère au foyer toute sa vie. Elle était épuisée. Elle ne s’est jamais plainte. Elle me disait souvent : « Tu verras, quand tu auras des enfants, tu n’existeras plus. » Je pensais que c’était une blague.' },
      ],
      fx: { clues: ['mere'] },
      choices: [
        { t: 'Votre mère a fait ses choix. Vous avez le droit d’en faire d’autres.', tag: 'empathie', fx: { relation: 10, confiance: 10, set: ['droit'] }, next: 'mathieu' },
        { t: '« Tu n’existeras plus. » Et vous, vous avez envie d’exister encore un peu ?', tag: 'ecoute', fx: { comprehension: 15, relation: 10, set: ['exister'] }, next: 'mathieu' },
        { t: 'Votre mère a peut-être raison, au fond.', tag: 'jugement', fx: { confiance: -10, bienEtre: -10 }, next: 'mathieu' },
      ],
    },
    mathieu: {
      phase: 'exploration',
      lines: [
        { s: 'aurelie', m: 'surpris', t: 'Mathieu, lui, il a dit « fonce ». Tout de suite. Sans réfléchir. Il a dit qu’il pouvait passer à 80 %, qu’il en avait marre de son open space de toute façon.' },
        { s: 'aurelie', m: 'gene', t: 'Je ne l’ai pas cru. Je me suis dit : il dit ça pour être gentil. Il ne sait pas ce que c’est, la liste. Enfin… si, maintenant, il sait un peu.' },
      ],
      fx: { clues: ['mathieu'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'aurelie', m: 'pensif', t: 'Je dois répondre vendredi. Qu’est-ce que je fais ? Et ne me dites pas « écoutez votre cœur », mon cœur fait des tableaux pour / contre.' }],
      choices: [
        { t: 'Prenez Mathieu au sérieux. Asseyez-vous avec lui ce soir, et organisez-vous à deux, pour de vrai.', tag: 'direct', next: 'fin_poste_b' },
        { t: 'Négociez : le poste, mais à 80 %. Vous avez le droit de demander.', tag: 'conseil', next: 'fin_negocie' },
        { t: 'Attendez que Jules soit à l’école, ce sera plus raisonnable.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_refus' },
      ],
    },
    fin_poste_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ any: [{ flag: 'droit' }, { flag: 'exister' }] }, { gauge: 'confiance', min: 45 }] }, next: 'fin_poste' }],
      else: 'fin_negocie',
    },
    fin_poste: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Le prendre au sérieux. Le croire. Ce n’est pas moi qui porte tout, c’est nous. Nous.' },
        { s: 'aurelie', m: 'content', t: 'Je vais dire oui. Je crois que je vais dire oui. Je vais dire oui ! Pardon, je crie. Je n’ai pas crié de joie depuis la naissance de Jules.' },
      ],
      ending: 'poste',
    },
    fin_negocie: {
      phase: 'conclusion',
      lines: [
        { s: 'aurelie', m: 'pensif', t: 'Le poste, à 80 %. Le mercredi pour les enfants. C’est raisonnable. Et c’est un peu à moi, quand même.' },
        { s: 'aurelie', m: 'content', t: 'Je vais leur demander. Au pire, ils disent non. Au mieux… j’ai une plante à moi.' },
      ],
      ending: 'negocie',
    },
    fin_refus: {
      phase: 'conclusion',
      lines: [
        { s: 'aurelie', m: 'triste', t: 'Oui. Vous avez raison. C’est plus raisonnable. Je refuserai vendredi.' },
        { s: 'narr', t: 'Elle range le tableau « pour / contre » dans son sac, la colonne « pour » pliée vers l’intérieur. Vous avez l’impression d’avoir rangé un rêve dans un tiroir, sous des bodies taille 3 mois.' },
      ],
      ending: 'refus',
    },
  },
  endings: {
    poste: {
      title: 'Cheffe comptable (et maman)',
      kind: 'reussite',
      stars: 3,
      text: [
        'Aurélie et Mathieu se sont assis à la table de la cuisine, avec le rouleau de la liste et un deuxième rouleau, vierge. Ils ont tout réorganisé. Mathieu passe à 80 %. Il a pris le mercredi. Il a acheté un livre de recettes « pour enfants qui ne mangent pas vert ».',
        'Aurélie a dit oui au poste. Le premier jour, elle a pleuré dans sa voiture. Quatre minutes. De joie, cette fois.',
        'Sa mère est venue voir son bureau. Elle a regardé la plante, longtemps. Puis elle a dit, tout bas : « J’aurais aimé, moi aussi. » C’est la première fois qu’elle le disait.',
      ],
      diagnosis: 'Légitimation du désir personnel, longtemps confondu avec un manque d’amour maternel. Décision prise à deux, appuyée sur un vrai partage de la charge. Très bel aboutissement.',
      invoice: '60 €. Payés avec sa première carte de visite : « Aurélie Chassagne, cheffe comptable ». Elle l’a fait imprimer trop tôt, par pure joie.',
      reward: { icon: '🪴', name: 'La plante de bureau', desc: 'Une bouture de sa plante, la sienne, celle du bureau à elle. Elle dit que « ça pousse vite, quand on arrose ».' },
    },
    negocie: {
      title: 'Quatre-vingts pour cent de bonheur',
      kind: 'progres',
      stars: 2,
      text: [
        'Aurélie a demandé le poste à 80 %. Ils ont dit oui. Elle a été tellement surprise qu’elle a demandé s’ils étaient sûrs. Ils étaient sûrs.',
        'Le mercredi, elle reste avec les enfants. Les autres jours, elle a un bureau, une équipe, et des bilans qui tombent juste au centime près.',
        'Elle culpabilise encore un peu. Le mercredi soir, surtout. Mais elle a remarqué que les enfants, eux, ne culpabilisaient pas du tout.',
      ],
      diagnosis: 'Compromis solide et réaliste. La culpabilité n’a pas disparu, mais elle ne décide plus à sa place.',
      invoice: '60 €. Avec un petit mot : « Merci de m’avoir laissée demander. Je ne savais pas qu’on pouvait. »',
      reward: { icon: '🧮', name: 'La calculatrice de cheffe', desc: 'Une grosse calculatrice à rouleau. Elle dit que le bruit l’apaise. « Tchik-tchik. Comme la voiture, mais en mieux. »' },
    },
    refus: {
      title: 'Le tiroir sous les bodies',
      kind: 'rate',
      stars: 0,
      text: [
        'Aurélie a refusé le poste vendredi. Sa mère a dit : « Tu as bien fait. » Aurélie a souri, et elle est restée vingt minutes dans la voiture.',
        'Le poste a été donné à une collègue, qui est très bien. Aurélie l’aide parfois, sans titre, sans plante.',
        'Mathieu lui a demandé, un soir : « Tu regrettes ? » Elle a dit non. Il ne l’a pas crue. Il avait raison.',
      ],
      diagnosis: 'La séance a validé la culpabilité au lieu de l’interroger. Le désir a été remis dans le tiroir. Il en ressortira, sans doute, plus tard, et plus fort.',
      invoice: '60 €. Réglés à l’heure. Comme toujours. Sans un mot.',
      reward: { icon: '🗄️', name: 'Le tiroir', desc: 'Une petite boîte en carton. À l’intérieur : une lettre d’offre d’emploi, pliée, sous un body taille 3 mois.' },
    },
  },
}
