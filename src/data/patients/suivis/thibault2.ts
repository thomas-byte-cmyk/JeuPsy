import type { Patient } from '../../../engine/types'
import { thibault } from '../thibault'

/**
 * THIBAULT — Séance de suivi (semaine 2)
 * Son père vient de prendre sa retraite. Il est perdu, il appelle Thibault tous les jours :
 * « Qu'est-ce que je fais de mes journées ? » Thibault lui a fait un planning Excel. Avec des KPI.
 * Effet miroir : le fils voit dans le père ce qu'il allait devenir. Il faut l'aider à proposer
 * à son père, non pas un planning, mais du temps ensemble, à ne rien produire.
 */
export const thibault2: Patient = {
  id: 'thibault2',
  suiteDe: 'thibault',
  name: 'Thibault Lancelin',
  age: '38 ans',
  job: 'Directeur de la performance opérationnelle',
  archetype: 'Séance de suivi',
  motif: '« Pas pour moi, cette fois. Pour mon père. Enfin, pour moi à cause de mon père. Enfin, je vous expliquerai. »',
  difficulty: 2,
  file: ['Deuxième rendez-vous. Il n’a pas envoyé de PDF avant la séance. Il a envoyé un mail pour s’excuser de ne pas avoir envoyé de PDF.'],
  characters: thibault.characters,
  decor: { time: 'matin', accent: '#2F6690', seat: 'fauteuil', props: ['agenda'] },
  startGauges: { confiance: 45, bienEtre: 35, relation: 40 },
  clues: {
    retraite: 'Son père vient de prendre sa retraite. Il appelle Thibault tous les jours : « Qu’est-ce que je fais de mes journées ? »',
    planning: 'Thibault lui a fait un planning Excel. Onglet « Indicateurs de retraite réussie ».',
    miroir: 'En voyant son père perdu, il s’est vu, lui, dans trente ans.',
    peche: 'Enfant, il allait à la pêche avec son père. Ils ne prenaient jamais rien. C’était son meilleur souvenir.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Thibault est de retour. Il pose son téléphone face contre la table. Puis il le retourne, parce qu’il a « peur que ce soit son père ». Puis il le repose face contre la table.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_chaise' }, t: 'Thibault entre, bronzé. Il a encore un peu de sable de Biarritz dans les mocassins. Il dit qu’il le garde exprès. « Pour me souvenir que c’est possible. »' },
        { s: 'narr', if: { flag: 's1_pere' }, t: 'Thibault entre. Il dit que son père et lui se parlent « sans rapport, maintenant ». Puis il ajoute : « C’est peut-être ça, le problème. »' },
        { s: 'narr', if: { flag: 's1_kpi_doux' }, t: 'Thibault entre avec un petit graphique plastifié. « Bons moments, Biarritz. » Il le montre, fier. Puis il range le graphique, gêné d’être fier.' },
        { s: 'narr', if: { flag: 's1_optimise' }, t: 'Thibault entre. Il a des cernes, et le rapport de vacances de 23 pages sous le bras. Il dit qu’il n’est « pas là pour ça ». Il ne le lâche pas.' },
        { s: 'narr', if: { flag: 's1_burnout' }, t: 'Thibault entre doucement. Il a repris le travail à mi-temps thérapeutique. Il dit le mot « thérapeutique » comme s’il avait un goût bizarre.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Thibault entre et s’assoit. Il ne demande pas si la séance peut être réduite. Vous le notez. C’est un indicateur.' },
        { s: 'thibault', m: 'gene', t: 'Mon père a pris sa retraite le 31 décembre. Depuis, il m’appelle tous les jours, à 9 h précises. « Qu’est-ce que je fais, aujourd’hui ? »' },
        { s: 'thibault', m: 'neutre', t: 'Alors je lui ai fait un planning. Excel. Trois onglets. Le troisième s’appelle « Indicateurs de retraite réussie ».' },
      ],
      fx: { clues: ['retraite', 'planning'] },
      choices: [
        { t: 'Qu’est-ce qu’il y a, dans l’onglet trois ?', tag: 'curiosite', fx: { relation: 10, set: ['onglet'] }, next: 'onglet' },
        { t: 'Qu’est-ce que ça vous fait, de l’entendre perdu comme ça ?', tag: 'ecoute', fx: { comprehension: 15 }, next: 'miroir' },
        { t: 'C’est très bien de l’aider. Le planning, c’est une bonne idée.', tag: 'jugement', fx: { comprehension: -10, set: ['valide_planning'] }, next: 'onglet' },
      ],
    },
    onglet: {
      phase: 'discussion',
      lines: [
        { s: 'thibault', m: 'neutre', t: 'Pas journaliers : 8 000. Livres lus : 2 par mois. Activité associative : 1. Appels au fils : 1 par jour, durée cible 4 minutes.' },
        { s: 'thibault', m: 'gene', t: 'Il l’a imprimé. Il me fait des comptes rendus. Hier, il m’a dit : « J’ai fait 8 214 pas, mais je n’ai pas aimé. » Et j’ai eu… un frisson.' },
      ],
      next: 'miroir',
    },
    miroir: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Il ne sait pas quoi faire de lui. Quarante ans à « très bien, mais », et là, plus personne pour dire « très bien ». Il ne sait pas s’il aime quelque chose.' },
        { s: 'thibault', m: 'triste', t: 'Et je me suis vu. Moi, dans trente ans. Avec un planning fait par mon fils. Si j’ai un fils. Je n’ai pas le temps d’avoir un fils.' },
      ],
      fx: { clues: ['miroir'] },
      choices: [
        { t: 'Vous vous êtes reconnu en lui. C’est ça, le frisson.', tag: 'empathie', fx: { comprehension: 10, relation: 15, set: ['reconnu'] }, next: 'souvenir' },
        { t: 'Vous, vous avez fait quoi avec lui, quand vous étiez petit ? Sans planning.', tag: 'curiosite', fx: { comprehension: 10, bienEtre: 10, set: ['enfance'] }, next: 'souvenir' },
        { t: 'Il faut lui trouver une association. Le bénévolat, c’est bien.', tag: 'conseil', fx: { relation: -5 }, next: 'souvenir' },
      ],
    },
    souvenir: {
      phase: 'exploration',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Quand j’étais petit, on allait à la pêche. Au bord de la Loire. On ne prenait jamais rien. Jamais. Il ne parlait pas, je ne parlais pas.' },
        { s: 'thibault', m: 'content', t: 'C’est le seul moment où il ne m’a jamais dit « mais ». Il n’y avait rien à évaluer. Il n’y avait pas de poisson.' },
      ],
      fx: { clues: ['peche'] },
      choices: [
        { t: 'Et si vous lui proposiez ça ? Pas un planning. Une matinée à la pêche, à ne rien prendre.', tag: 'direct', fx: { confiance: 15, bienEtre: 10, set: ['idee_peche'] }, next: 'conclusion' },
        { t: '…', tag: 'silence', fx: { comprehension: 5 }, next: 'silence_loire' },
        { t: 'Vous pourriez ajouter « pêche » dans l’onglet trois ?', tag: 'absurde', fx: { comprehension: -5, bienEtre: 5 }, next: 'conclusion' },
      ],
    },
    silence_loire: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. Thibault regarde par la fenêtre. Ses doigts arrêtent de pianoter sur l’accoudoir. Ça dure longtemps. Il ne regarde pas l’horloge.' },
        { s: 'thibault', m: 'surpris', t: 'C’est ça. C’était exactement ce silence-là. Au bord de la Loire. Je… je pourrais l’emmener. Juste… l’emmener.' },
      ],
      fx: { confiance: 10, relation: 10, set: ['idee_peche'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'thibault', m: 'neutre', t: 'Bon. Il m’appelle demain à 9 h. Qu’est-ce que je lui réponds ? Je dois avoir une réponse.' }],
      choices: [
        { t: 'Supprimez l’onglet trois. Et proposez-lui la Loire, samedi. Sans canne à pêche s’il le faut.', tag: 'direct', next: 'fin_peche_b' },
        { t: 'Gardez le planning, mais ajoutez une ligne : « Une chose que j’aime. »', tag: 'conseil', next: 'fin_ligne' },
        { t: 'Améliorez le planning : il lui manque peut-être des objectifs plus motivants.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_onglet4' },
      ],
    },
    fin_peche_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'idee_peche' }, { gauge: 'confiance', min: 45 }] }, next: 'fin_peche' }],
      else: 'fin_ligne',
    },
    fin_peche: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Supprimer l’onglet trois. Je n’ai jamais supprimé un onglet de ma vie. Je les masque.' },
        { s: 'thibault', m: 'content', t: 'Samedi. La Loire. Ne rien prendre. Je ne vais même pas noter l’heure. Bon, je vais la noter. Mais je ne vais pas la regarder.' },
      ],
      ending: 'peche',
    },
    fin_ligne: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'pensif', t: 'Une ligne : « Une chose que j’aime. » Sans cible. Sans durée. C’est très inconfortable. C’est sûrement bien.' },
        { s: 'thibault', m: 'neutre', t: 'Je vais l’ajouter dans mon planning à moi aussi. En haut. En gras. Non. Pas en gras.' },
      ],
      ending: 'ligne',
    },
    fin_onglet4: {
      phase: 'conclusion',
      lines: [
        { s: 'thibault', m: 'content', t: 'Des objectifs plus motivants. Évidemment. Un onglet quatre : « Défis ». Semi-marathon en juin. Il a 69 ans, mais c’est un challenge.' },
        { s: 'narr', t: 'Il sort son ordinateur pour commencer tout de suite. Vous avez l’impression d’avoir vu un poisson remonter la Loire, et repartir.' },
      ],
      ending: 'onglet4',
    },
  },
  endings: {
    peche: {
      title: 'Rien pris, tout gagné',
      kind: 'reussite',
      stars: 3,
      text: [
        'Samedi, Thibault et son père sont allés au bord de la Loire. Ils n’avaient pas de permis de pêche. Ils se sont assis sur un banc, avec un thermos. Ils n’ont rien pris, parce qu’il n’y avait rien à prendre.',
        'Au bout d’une heure de silence, son père a dit : « Tu te souviens, quand tu étais petit ? C’étaient mes meilleurs samedis. » Thibault a dit : « Les miens aussi. » Personne n’a dit « mais ».',
        'Ils y retournent tous les samedis. Le père a jeté le planning. Thibault a masqué l’onglet trois du sien. Il dit que c’est « une suppression progressive ».',
      ],
      diagnosis: 'Rupture de la transmission du « très bien, mais » : le fils offre au père ce qu’il n’a jamais reçu, un temps sans évaluation. Bénéfice des deux côtés. Très bel aboutissement.',
      invoice: '60 €. Virement, avec pour libellé : « Séance. Rien à ajouter. » C’est la première fois.',
      reward: { icon: '🎣', name: 'Le bouchon de pêche', desc: 'Un vieux bouchon rouge et blanc, de quand il était petit. Il n’a jamais rien attrapé. C’était tout l’intérêt.' },
    },
    ligne: {
      title: 'Une chose que j’aime',
      kind: 'progres',
      stars: 2,
      text: [
        'Thibault a ajouté la ligne dans le planning de son père. Le premier jour, son père a écrit : « Je ne sais pas. » Le deuxième : « Le café du matin. » Le cinquième : « Quand tu appelles et que tu n’as pas besoin de raccrocher vite. »',
        'Thibault a lu ça trois fois. Il a rappelé. Il n’a pas raccroché vite.',
        'Le planning est toujours là, mais il rétrécit. Les appels, eux, rallongent. Personne ne les chronomètre plus.',
      ],
      diagnosis: 'Ouverture prudente vers le plaisir, encore médiatisée par l’outil. Le lien père-fils se réchauffe. À poursuivre.',
      invoice: '60 €. Accompagnés d’un petit graphique : « Durée des appels avec papa ». La courbe monte. Il a précisé : « Ce n’est pas un objectif. »',
      reward: { icon: '☕', name: 'La tasse du matin', desc: 'Une tasse ébréchée, envoyée par le père de Thibault. Mot : « Une chose que j’aime. Pour votre bureau. »' },
    },
    onglet4: {
      title: 'Onglet quatre : « Défis »',
      kind: 'rate',
      stars: 0,
      text: [
        'Thibault a créé l’onglet « Défis ». Semi-marathon, apprentissage de l’espagnol, rénovation de la cuisine, et « lire Proust (intégrale) ». Son père a dit « très bien ». Sans « mais ». Ce qui était le plus inquiétant.',
        'En février, son père a fait un malaise à la boulangerie, au 9 000e pas de la journée. Un apprenti lui a tenu les pieds en l’air.',
        'Thibault a reconnu la scène. Il est venu à l’hôpital avec son ordinateur. Puis il l’a refermé. C’est un début, mais il a coûté cher.',
      ],
      diagnosis: 'La séance a renforcé le schéma de performance et l’a transmis au père. Le fils reproduit avec lui ce qu’il a subi. L’alerte est venue du corps, encore.',
      invoice: '60 €. Payés avec une note de frais : « Accompagnement senior — performance ». Elle a été refusée.',
      reward: { icon: '📊', name: 'L’onglet quatre', desc: 'Une impression couleur. En bas, au stylo, de la main du père : « Je préférais la pêche. »' },
    },
  },
}
