import type { Patient } from '../../../engine/types'
import { kevin } from '../kevin'

/**
 * KÉVIN — Séance de suivi (semaine 2)
 * Samedi, il est invité aux 30 ans de Sabrina, au bowling, avec ses amis ET ses parents.
 * Il a écrit un script de 38 répliques (« Leçon 14 : les beaux-parents »).
 * Ce qu'il faut entendre : la peur qu'on rie de lui. Et lui faire voir que le cadeau qu'il a
 * fabriqué lui-même (un mini-ascenseur qui s'allume) dit tout mieux que le script.
 */
export const kevin2: Patient = {
  id: 'kevin2',
  suiteDe: 'kevin',
  name: 'Kévin Douvre',
  age: '29 ans',
  job: 'Technicien en maintenance d’ascenseurs',
  archetype: 'Séance de suivi',
  motif: '« Urgent mais pas grave. Enfin si, grave. Samedi. » (Message laissé à 6 h 12.)',
  difficulty: 1,
  file: ['Deuxième rendez-vous. Il est arrivé avec un classeur à anneaux et une boîte à chaussures percée de petits trous.'],
  characters: kevin.characters,
  decor: { time: 'midi', accent: '#D17A22', seat: 'fauteuil', props: [] },
  startGauges: { confiance: 45, bienEtre: 35, relation: 40 },
  clues: {
    bowling: 'Samedi, Sabrina fête ses 30 ans au bowling. Ses amis seront là. Ses parents aussi.',
    script: 'Il a écrit un script de 38 répliques : « Leçon 14 : les beaux-parents ».',
    rire: 'Sa vraie peur : qu’on rie de lui, comme la classe de quatrième.',
    cadeau: 'Dans la boîte à chaussures : un mini-ascenseur qu’il a fabriqué. Le bouton « 4 » s’allume.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Kévin est de retour. Il pose le classeur sur ses genoux, puis la boîte à chaussures sur le classeur, puis ses deux mains sur la boîte, comme si elle risquait de s’envoler.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_ascenseur' }, t: 'Kévin entre. Il ne sent pas le vétiver. Il sent le café. Il annonce, très vite, qu’il voit Sabrina « en vrai, plusieurs fois, sans panne ».' },
        { s: 'narr', if: { flag: 's1_marcel' }, t: 'Kévin entre avec un pot de confiture de cerises « de la part de Papi Marcel ». Il dit que l’histoire des cerises a eu « un effet statistiquement significatif » sur Sabrina.' },
        { s: 'narr', if: { flag: 's1_lecon13' }, t: 'Kévin entre. Il cite sa leçon 13 avant même de s’asseoir : « Étape 1 : ne pas réciter. » Il ajoute qu’il trouve ça « très dur, de ne pas réciter ».' },
        { s: 'narr', if: { flag: 's1_lecon7' }, t: 'Kévin entre. Il ne sent rien du tout. Il précise qu’il a « tout lavé deux fois » et que le bowling a levé son interdiction. C’est important pour la suite.' },
        { s: 'narr', if: { flag: 's1_vexe' }, t: 'Kévin entre, sans vous regarder. Il dit qu’il a hésité à revenir. Puis qu’il n’avait personne d’autre à qui demander. Ce n’est pas très flatteur, mais c’est sincère.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Kévin entre, s’assoit, se relève, se rassoit. Il demande si le fauteuil « a bien été révisé ». Déformation professionnelle.' },
        { s: 'kevin', m: 'panique', t: 'Sabrina a trente ans samedi. Elle fête ça au bowling. Elle m’a invité. Avec ses amis. Et ses parents. Ses PARENTS, docteure.' },
        { s: 'kevin', m: 'gene', t: 'Alors j’ai travaillé. J’ai écrit la leçon 14 : « Les beaux-parents ». Trente-huit répliques. Classées par situation. Il y a même un intercalaire « Strike ».' },
      ],
      fx: { clues: ['bowling', 'script'] },
      choices: [
        { t: 'Montrez-moi ce classeur.', tag: 'curiosite', fx: { relation: 10, set: ['classeur'] }, next: 'script' },
        { t: 'Qu’est-ce qui vous fait le plus peur, samedi ?', tag: 'ecoute', fx: { comprehension: 15 }, next: 'peur' },
        { t: 'Très bien. On répète les 38 répliques ensemble, je fais la belle-mère.', tag: 'conseil', fx: { comprehension: -10, set: ['repetition'] }, next: 'repetition' },
      ],
    },
    script: {
      phase: 'discussion',
      lines: [
        { s: 'kevin', m: 'content', t: 'Réplique 1 : « Enchanté, Monsieur. Belle poignée de main. Vous pratiquez ? » Réplique 2 : « Madame, je vois de qui Sabrina tient son sourire. » Réplique 3, en cas de strike : « Joli coup, beau-papa. »' },
        { s: 'kevin', m: 'pensif', t: 'Je me suis arrêté sur la réplique 3. « Beau-papa », c’est peut-être un peu tôt. J’ai mis un point d’interrogation au crayon.' },
      ],
      choices: [
        { t: 'Et si Kévin, sans classeur, disait juste bonjour ?', tag: 'direct', fx: { comprehension: 10, confiance: 5 }, next: 'peur' },
        { t: 'Ce classeur, il vous protège de quoi ?', tag: 'ecoute', fx: { comprehension: 15, relation: 5 }, next: 'peur' },
      ],
    },
    repetition: {
      phase: 'discussion',
      lines: [
        { s: 'narr', t: 'Vous jouez la belle-mère. Kévin vous serre la main avec une solennité de remise de médaille et vous complimente sur votre sourire. Réplique 2. Vous avez un peu honte, pour vous deux.' },
        { s: 'kevin', m: 'triste', t: 'Vous voyez ? Même vous, vous avez pincé les lèvres. C’est exactement ça. C’est ça, le bruit.' },
      ],
      next: 'peur',
    },
    peur: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'triste', t: 'Ce qui me fait peur… C’est qu’ils rient. Pas avec moi. De moi. Comme en quatrième. Un bowling, c’est plein de gens qui regardent quelqu’un se tromper.' },
        { s: 'kevin', m: 'pensif', t: 'Avec le classeur, au moins, si on rit, c’est de la leçon 14. Pas de moi.' },
      ],
      fx: { clues: ['rire'] },
      choices: [
        { t: 'Le classeur, c’est une armure. Mais Sabrina vous a invité, vous. Pas le classeur.', tag: 'empathie', fx: { relation: 15, confiance: 10, set: ['armure'] }, next: 'boite' },
        { t: 'Et si on riait avec vous ? Ça arrive, aussi.', tag: 'curiosite', fx: { comprehension: 10, bienEtre: 5 }, next: 'boite' },
        { t: 'Allons, à 29 ans, on ne se fait plus moquer.', tag: 'jugement', fx: { confiance: -15, relation: -10 }, next: 'boite' },
      ],
    },
    boite: {
      phase: 'exploration',
      lines: [
        { s: 'kevin', m: 'gene', t: 'Il y a aussi… le cadeau. Je ne sais pas si c’est une bonne idée. Ne riez pas.' },
        { s: 'narr', t: 'Il ouvre la boîte à chaussures. Dedans : un ascenseur miniature, en contreplaqué, avec une cabine qui monte quand on tourne une manivelle. Il appuie sur le bouton « 4 ». Il s’allume.' },
        { s: 'kevin', m: 'pensif', t: 'C’est la résidence des Tilleuls. L’étage où elle m’a appelé « le chevalier ». J’ai mis trois semaines. Le câblage est aux normes.' },
      ],
      fx: { clues: ['cadeau'] },
      choices: [
        { t: 'Kévin. Ce cadeau, c’est vous. Il dit tout ce que le classeur essaie de dire.', tag: 'empathie', fx: { relation: 15, confiance: 15, bienEtre: 10, set: ['cadeau_ok'] }, next: 'conclusion' },
        { t: 'C’est très beau. Vous ne voulez pas aussi prendre des fleurs, pour être sûr ?', tag: 'conseil', fx: { confiance: -5 }, next: 'conclusion' },
        { t: '…', tag: 'silence', fx: { comprehension: 5, set: ['silence_boite'] }, next: 'silence_boite' },
      ],
    },
    silence_boite: {
      phase: 'exploration',
      lines: [
        { s: 'narr', t: 'Vous ne dites rien. Kévin fait monter la cabine, puis descendre. Le bouton reste allumé.' },
        { s: 'kevin', m: 'content', t: 'Vous ne riez pas. Vous regardez. C’est… c’est ça que je voudrais, samedi. Qu’on regarde.' },
      ],
      fx: { confiance: 10, set: ['cadeau_ok'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'kevin', m: 'pensif', t: 'Alors, pour samedi. Le classeur, je le prends ou pas ? Il rentre dans le casier à boules, j’ai mesuré.' }],
      choices: [
        { t: 'Laissez le classeur. Prenez la boîte. Et dites bonjour, juste bonjour.', tag: 'direct', next: 'fin_soi_b' },
        { t: 'Gardez trois fiches dans la poche, pas plus. Le reste, improvisez.', tag: 'conseil', next: 'fin_fiches' },
        { t: 'Apprenez les 38 répliques par cœur, comme ça, plus de classeur.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_script' },
      ],
    },
    fin_soi_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'cadeau_ok' }, { gauge: 'confiance', min: 50 }] }, next: 'fin_soi' }],
      else: 'fin_fiches',
    },
    fin_soi: {
      phase: 'conclusion',
      scene: 'hearts',
      lines: [
        { s: 'kevin', m: 'surpris', t: 'Juste bonjour. Sans « belle poignée de main ». Bonjour.' },
        { s: 'kevin', m: 'rire', t: 'Je vais laisser le classeur ici. Vous pouvez le garder ? Comme ça, s’il me manque, je sais où il est.' },
      ],
      ending: 'soi',
    },
    fin_fiches: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'pensif', t: 'Trois fiches. Bonjour, joyeux anniversaire, et… je garde la troisième en joker.' },
        { s: 'kevin', m: 'content', t: 'Et la boîte, je la prends quand même. Elle rentre aussi dans le casier, j’ai mesuré.' },
      ],
      ending: 'fiches',
    },
    fin_script: {
      phase: 'conclusion',
      lines: [
        { s: 'kevin', m: 'content', t: 'Par cœur ! Mais oui ! Plus de classeur, donc plus personne ne voit le classeur. C’est brillant.' },
        { s: 'narr', t: 'Il repart en récitant la réplique 1 dans l’escalier. Vous l’entendez encore sur le parking. « Belle poignée de main. Vous pratiquez ? »' },
      ],
      ending: 'script',
    },
  },
  endings: {
    soi: {
      title: 'Le chevalier du bowling',
      kind: 'reussite',
      stars: 3,
      text: [
        'Samedi, Kévin a dit « bonjour » au père de Sabrina. Juste bonjour. Le père a répondu : « Ah, c’est vous, l’ascensoriste ? Moi, j’ai fait trente ans dans les ascenseurs, à Roanne. » Ils ont parlé de parachutes de cabine pendant toute la deuxième partie.',
        'Kévin a fait trois gouttières d’affilée. Tout le monde a ri. Lui aussi. Il a découvert que c’était un rire complètement différent, celui-là.',
        'Quand Sabrina a ouvert la boîte et appuyé sur le « 4 », elle n’a rien dit. Elle l’a embrassé devant ses parents. Sa mère a dit : « Enfin un garçon qui sait réparer des choses. »',
      ],
      diagnosis: 'Abandon du script au profit d’une présence authentique. La peur du ridicule a été reconnue, puis traversée. Très bel aboutissement.',
      invoice: '60 €. Plus le classeur, laissé en dépôt. Étiquette sur la tranche : « À ne plus ouvrir (sauf urgence) ».',
      reward: { icon: '🎳', name: 'La quille dédicacée', desc: 'Une quille de bowling signée par toute la tablée. Le père de Sabrina a écrit : « Bienvenue, chevalier. »' },
    },
    fiches: {
      title: 'Trois fiches bristol',
      kind: 'progres',
      stars: 2,
      text: [
        'Kévin a utilisé deux fiches sur trois. « Bonjour » et « Joyeux anniversaire ». Il les a lues un peu fort, mais personne ne l’a remarqué, à cause des quilles.',
        'La troisième fiche, le joker, il l’a sortie au moment du gâteau. Elle disait : « Je suis content d’être là. » Il l’a lue. C’était vrai. Sabrina l’a gardée.',
        'Le mini-ascenseur trône sur le buffet de Sabrina. Ses parents l’ont trouvé « original ». Il travaille sur la fiche suivante : « Original, c’est bien ? »',
      ],
      diagnosis: 'Béquille allégée, encore présente. Le désir d’être soi progresse plus vite que la confiance. C’est dans le bon ordre.',
      invoice: '60 €. Payés en liquide. Il avait préparé la monnaie exacte la veille.',
      reward: { icon: '🗂️', name: 'La fiche joker', desc: 'Une fiche bristol, un peu froissée : « Je suis content d’être là. » Sabrina vous l’a fait passer, « pour vos archives ».' },
    },
    script: {
      title: 'Réplique 39',
      kind: 'rate',
      stars: 0,
      text: [
        'Kévin a récité les 38 répliques dans l’ordre, sans le classeur. Le problème, c’est que la soirée, elle, n’avait pas lu le classeur. Il a dit « Joli coup, beau-papa » à un inconnu de la piste 6.',
        'Il a complimenté le sourire de la mère de Sabrina. Deux fois. Puis celui de sa tante. Puis celui de la serveuse. Sabrina l’a regardé comme on regarde un ascenseur qui fait un bruit bizarre.',
        'Le cadeau est resté dans la voiture. Il a écrit une réplique 39 en rentrant : « Pardon. » C’est la meilleure du classeur.',
      ],
      diagnosis: 'La séance a renforcé la défense au lieu de l’interroger. Apprendre le script par cœur, c’est encore porter l’armure, mais à l’intérieur.',
      invoice: '60 €. Avec un mot : « Merci pour la répétition. » Il était sincère. C’est pire.',
      reward: { icon: '📚', name: 'Le classeur « Leçon 14 »', desc: 'Trente-huit répliques, une trente-neuvième au stylo rouge. Intercalaire « Strike » intact.' },
    },
  },
}
