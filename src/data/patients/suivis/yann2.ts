import type { Patient } from '../../../engine/types'
import { yann } from '../yann'

/**
 * YANN — Séance de suivi (semaine 2)
 * Pour ses 40 ans, Léa lui a donné… son code de téléphone, sur un post-it. « Je n'ai rien à cacher. »
 * Le post-it est dans son portefeuille. Il ne l'a pas utilisé. Il y pense tout le temps.
 * Enjeu : comprendre que la confiance ne se prouve pas par un accès, et rendre le post-it.
 */
export const yann2: Patient = {
  id: 'yann2',
  suiteDe: 'yann',
  name: 'Yann Pelletier',
  age: '40 ans (depuis une semaine)',
  job: 'Agent immobilier',
  archetype: 'Séance de suivi',
  motif: '« Rendez-vous urgent. A précisé : “Il ne s’est rien passé. C’est justement ça.” »',
  difficulty: 2,
  file: ['Deuxième rendez-vous. Il a regardé par la fenêtre en arrivant. Puis il a regardé par la fenêtre en se moquant de lui-même. C’est nouveau.'],
  characters: yann.characters,
  decor: { time: 'soir', accent: '#B23A48', seat: 'fauteuil', props: [] },
  startGauges: { confiance: 40, bienEtre: 35, relation: 40 },
  clues: {
    postit: 'Pour ses 40 ans, Léa lui a donné son code de téléphone, sur un post-it. « Je n’ai rien à cacher. »',
    portefeuille: 'Le post-it est dans son portefeuille, derrière la carte Vitale. Il ne l’a pas utilisé. Il y pense douze fois par jour.',
    preuve: 'Il croyait que la preuve le rassurerait. Le post-it l’inquiète encore plus.',
    cindy: 'Cindy, elle aussi, lui avait donné son code. C’était un an avant.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Yann est de retour. Il pose son portefeuille sur la table basse, à côté de la boîte de mouchoirs. Il le regarde comme on regarde un chien qui peut mordre.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_confiance' }, t: 'Yann entre. Il dit que la séance de couple de mardi, ici, avec Léa, l’a « essoré ». Léa a beaucoup parlé de la Twingo. Il l’avait bien mérité.' },
        { s: 'narr', if: { flag: 's1_gilbert' }, t: 'Yann entre. Il dit que Gilbert lui a rendu son gilet de camouflage « pour de bon ». Et qu’il a respiré trois fois, cette semaine, quand Léa a retourné son téléphone.' },
        { s: 'narr', if: { flag: 's1_surprise' }, t: 'Yann entre. La fête a eu lieu. Il a fait semblant d’être surpris. « Très mal. » Il dit qu’il n’a pas rappelé Gilbert depuis. « Enfin, pas beaucoup. »' },
        { s: 'narr', if: { flag: 's1_enquete' }, t: 'Yann entre. Léa est revenue de chez sa sœur. Ils ont eu « la conversation ». Il a l’air d’avoir dormi trois heures en une semaine.' },
        { s: 'narr', if: { flag: 's1_porte' }, t: 'Yann entre. Vous ne l’attendiez pas. Il dit que la Clio blanche de Gilbert « n’est plus d’actualité ». Puis : « J’ai besoin d’aide. Vraiment. Sans étiquette. »' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Yann entre, s’assoit, puis se relève pour regarder par la fenêtre. Pas de Twingo. Il se rassoit. « Pardon. Réflexe. »' },
        { s: 'yann', m: 'gene', t: 'Pour mes 40 ans, Léa m’a offert une montre. Et un post-it. Avec son code de téléphone dessus. Elle a dit : « Je n’ai rien à cacher. Je ne veux plus que tu aies peur. »' },
        { s: 'yann', m: 'panique', t: 'Il est là. Dans mon portefeuille. Derrière ma carte Vitale. Je ne l’ai pas utilisé. Mais j’y pense douze fois par jour. J’ai compté.' },
      ],
      fx: { clues: ['postit', 'portefeuille'] },
      choices: [
        { t: 'Qu’est-ce qui se passe en vous, quand vous y pensez ?', tag: 'ecoute', fx: { comprehension: 15 }, next: 'preuve' },
        { t: 'Vous pouvez me montrer le post-it ?', tag: 'curiosite', fx: { relation: 10, set: ['montre'] }, next: 'postit' },
        { t: 'Elle vous l’a donné. Vérifiez une fois, et vous serez tranquille.', tag: 'conseil', fx: { confiance: -10, comprehension: -10, set: ['verifier'] }, next: 'preuve' },
      ],
    },
    postit: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Il sort le post-it. Jaune. Six chiffres, de l’écriture ronde de Léa. Et en dessous, un petit cœur. Yann le pose sur la table comme une pièce à conviction.' },
        { s: 'yann', m: 'triste', t: 'Le cœur, c’est ça le pire. Elle me fait confiance. Et moi, je trimballe son code comme un détective.' },
      ],
      next: 'preuve',
    },
    preuve: {
      phase: 'exploration',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Je croyais que si j’avais accès, je serais rassuré. Plus de secret, plus de peur. Et c’est l’inverse. Maintenant, la peur, c’est : « Et si je regarde, et que je trouve ? » Ou pire : « Et si je regarde, et que je ne trouve rien, et que j’ai quand même peur ? »' },
      ],
      fx: { clues: ['preuve'] },
      choices: [
        { t: 'Vous avez déjà eu un code, avant ?', tag: 'curiosite', fx: { comprehension: 15, set: ['code_avant'] }, next: 'cindy' },
        { t: 'Aucune preuve ne suffira, parce que la peur ne vient pas de Léa.', tag: 'direct', fx: { comprehension: 10, confiance: 5, set: ['pas_lea'] }, next: 'cindy' },
        { t: 'Si elle n’a rien à cacher, de quoi vous avez peur, franchement ?', tag: 'jugement', fx: { confiance: -10, relation: -10 }, next: 'cindy' },
      ],
    },
    cindy: {
      phase: 'exploration',
      lines: [
        { s: 'yann', m: 'triste', t: 'Cindy. Elle m’avait donné son code. Un an avant. « On n’a rien à se cacher. » C’est ce qu’elle avait dit. Exactement les mêmes mots.' },
        { s: 'yann', m: 'larmes', t: 'Alors quand Léa a dit ça… j’ai entendu Cindy. Et Léa, elle, ne sait pas qu’elle a dit la même phrase. Elle croyait m’offrir un cadeau.' },
      ],
      fx: { clues: ['cindy'] },
      choices: [
        { t: 'Léa n’est pas Cindy. Mais votre peur, elle, se souvient de Cindy. Les deux sont vrais.', tag: 'empathie', fx: { relation: 15, bienEtre: 10, set: ['deux_vrais'] }, next: 'conclusion' },
        { t: 'Et si vous disiez à Léa ce que cette phrase vous a fait ?', tag: 'direct', fx: { confiance: 10, set: ['dire_lea'] }, next: 'conclusion' },
        { t: '…', tag: 'silence', fx: { comprehension: 5 }, next: 'silence_postit' },
      ],
    },
    silence_postit: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. Yann regarde le post-it. Il le plie en deux. Puis en quatre. Le petit cœur disparaît dans le pli.' },
        { s: 'yann', m: 'pensif', t: 'Je ne veux pas qu’elle me prouve quelque chose. Je veux… arrêter d’avoir besoin de preuves. C’est ça, hein ?' },
      ],
      fx: { confiance: 10, relation: 10, set: ['deux_vrais'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'yann', m: 'neutre', t: 'Bon. Et le post-it ? Je le garde ? Je le jette ? Je l’encadre ? Gilbert suggère de l’apprendre par cœur et de le brûler. Gilbert regarde trop de films.' }],
      choices: [
        { t: 'Rendez-le à Léa. Et dites-lui pourquoi : Cindy, la phrase, la peur. Sans le code.', tag: 'direct', next: 'fin_rendu_b' },
        { t: 'Rangez-le dans un tiroir, chez vous. Ni sur vous, ni à la poubelle.', tag: 'conseil', next: 'fin_tiroir' },
        { t: 'Regardez une fois, une seule. Et après, vous n’y penserez plus.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_une_fois' },
      ],
    },
    fin_rendu_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ any: [{ flag: 'deux_vrais' }, { flag: 'dire_lea' }, { flag: 'pas_lea' }] }, { not: 'verifier' }, { gauge: 'confiance', min: 40 }] }, next: 'fin_rendu' }],
      else: 'fin_tiroir',
    },
    fin_rendu: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'yann', m: 'pensif', t: 'Le rendre. Avec les mots. Cindy. La phrase. Et dire : « Je n’ai pas besoin de ton code. J’ai besoin d’apprendre à ne pas en avoir besoin. »' },
        { s: 'yann', m: 'content', t: 'Elle va pleurer. Moi aussi. Et Gilbert va être déçu, il voulait faire brûler quelque chose.' },
      ],
      ending: 'rendu',
    },
    fin_tiroir: {
      phase: 'conclusion',
      lines: [
        { s: 'yann', m: 'neutre', t: 'Un tiroir. Pas sur moi. Pas loin non plus. D’accord. Ça, je peux.' },
        { s: 'yann', m: 'pensif', t: 'Le tiroir des chaussettes. Personne ne cherche rien dans le tiroir des chaussettes.' },
      ],
      ending: 'tiroir',
    },
    fin_une_fois: {
      phase: 'conclusion',
      lines: [
        { s: 'yann', m: 'surpris', t: 'Une fois. Une seule. Et après, c’est fini. C’est… logique, en fait.' },
        { s: 'narr', t: 'Il range le post-it dans son portefeuille, derrière la carte Vitale. Il a l’air soulagé. C’est précisément ce qui vous inquiète.' },
      ],
      ending: 'une_fois',
    },
  },
  endings: {
    rendu: {
      title: 'Le post-it rendu',
      kind: 'reussite',
      stars: 3,
      text: [
        'Le soir même, Yann a rendu le post-it à Léa. Il lui a parlé de Cindy, de la phrase, des douze fois par jour. Il a dit : « Je ne veux pas ton code. Je veux apprendre à ne pas en avoir besoin. »',
        'Léa a pleuré. Puis elle a pris le post-it, a barré le code, et a laissé le petit cœur. Elle l’a collé sur le frigo. Il y est toujours.',
        'Gilbert a été invité à dîner, en échange de la promesse de ne plus jamais acheter de jumelles. Il a apporté un gratin. Personne n’a rien surveillé, à part la cuisson.',
      ],
      diagnosis: 'Prise de conscience décisive : la jalousie est reliée à son origine, et la confiance n’est plus confondue avec le contrôle. Très bel aboutissement.',
      invoice: '60 €. Payés en liquide. Le billet était plié en quatre, comme le post-it. Il s’est excusé : « Réflexe. »',
      reward: { icon: '💛', name: 'Le post-it au petit cœur', desc: 'Une photocopie. Le code est barré. Le cœur, non. Léa a écrit dessous : « Ça, tu peux le garder. »' },
    },
    tiroir: {
      title: 'Le tiroir des chaussettes',
      kind: 'progres',
      stars: 2,
      text: [
        'Yann a rangé le post-it dans le tiroir des chaussettes. Il ne l’a pas regardé. Il y a pensé six fois par jour la première semaine. Trois fois la deuxième. Il a compté. Il compte toujours, mais à la baisse.',
        'Il n’a pas encore parlé de Cindy à Léa. Mais il a commencé une phrase, un soir. Il a dit : « Il y a un truc, avant toi… » Puis il a dit « rien ». Léa a dit : « Quand tu veux. » Elle attend.',
        'Un matin, il a mis des chaussettes dépareillées. Il était tellement concentré à ne pas regarder le post-it.',
      ],
      diagnosis: 'Mise à distance de l’objet de contrôle, sans élaboration complète. La compulsion diminue. La parole sur l’origine de la blessure est en chemin.',
      invoice: '60 €. Réglés par virement. Libellé : « Séance (tiroir) ». Il espère que vous comprendrez. Vous comprenez.',
      reward: { icon: '🧦', name: 'Les chaussettes dépareillées', desc: 'Une rouge, une bleue. Il dit que c’est « un rappel de ne pas tout contrôler, même les chaussettes ».' },
    },
    une_fois: {
      title: 'Juste une fois',
      kind: 'rate',
      stars: 0,
      text: [
        'Yann a regardé le téléphone de Léa « une seule fois », un dimanche, pendant qu’elle prenait sa douche. Il n’a rien trouvé. Des photos de pièce montée. Un message de sa mère. Une liste de courses.',
        'Il n’a pas été rassuré. Il a regardé une deuxième fois, le mardi. « Pour être sûr. » Puis le jeudi. Léa l’a vu, le jeudi.',
        'Elle n’a rien dit. Elle a changé son code. Elle ne lui a pas donné le nouveau. Gilbert a appelé : « Je ressors la Twingo, mon grand ? » Yann a dit non. Pour l’instant.',
      ],
      diagnosis: 'Le conseil a validé la logique de vérification. Or la vérification n’apaise jamais l’anxiété : elle la nourrit. La confiance offerte a été abîmée.',
      invoice: '60 €. Réglés en retard. Il a regardé trois fois son compte en banque avant de payer, « pour être sûr ».',
      reward: { icon: '🔒', name: 'Le cadenas', desc: 'Un petit cadenas à code, laissé sur votre table basse. Il n’a pas dit le code. Vous n’avez pas demandé.' },
    },
  },
}
