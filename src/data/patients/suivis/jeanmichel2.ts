import type { Patient } from '../../../engine/types'
import { jeanmichel } from '../jeanmichel'

/**
 * JEAN-MICHEL — Séance de suivi (semaine 2)
 * Josiane expose ses aquarelles à la médiathèque. On a demandé à Jean-Michel un petit discours
 * de trois minutes au vernissage. Il en a écrit quarante et une. Sur le ferry, surtout.
 * Enjeu : un discours qui parle d'elle et pas de lui. Le meilleur discours tient en une phrase.
 * Mécanique : la patience de la psy s'use à chaque digression, comme la première fois.
 */
export const jeanmichel2: Patient = {
  id: 'jeanmichel2',
  suiteDe: 'jeanmichel',
  name: 'Jean-Michel Verbiage',
  age: '66 ans',
  job: 'Ancien commentateur de courses hippiques',
  archetype: 'Séance de suivi',
  motif: '« Un discours à préparer. A précisé au téléphone : “Trois minutes. C’est court, trois minutes. C’est même indécent.” » (L’appel a duré 22 minutes.)',
  difficulty: 2,
  file: ['Deuxième rendez-vous. Il est arrivé avec un tapuscrit relié. Épaisseur : celle d’un annuaire de Saône-et-Loire.'],
  characters: jeanmichel.characters,
  decor: { time: 'midi', accent: '#D9A441', seat: 'fauteuil', props: ['chronometre'] },
  startGauges: { confiance: 55, bienEtre: 45, relation: 40, patience: 75 },
  clues: {
    expo: 'Josiane expose ses aquarelles à la médiathèque. Vernissage samedi.',
    discours: 'On lui a demandé trois minutes de discours. Il en a écrit quarante et une.',
    ferry: 'Dans le discours, il y a onze minutes sur le ferry de 1987. Josiane n’était pas sur le ferry.',
    peur: 'Sa peur : que, s’il parle peu, on ne voie plus que lui ne sert à rien.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Jean-Michel est de retour. Il s’assoit, ouvre la bouche, puis la referme. Il compte jusqu’à trois en silence, sur ses doigts. Il a l’air très fier de lui.' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_horloge' }, t: 'Jean-Michel entre, s’assoit, et écoute votre horloge. Trois secondes. Quatre. Puis il dit : « Elle a un joli tic-tac. Josiane l’a peinte, vous savez. »' },
        { s: 'narr', if: { flag: 's1_une_question' }, t: 'Jean-Michel entre. Il annonce que Josiane en est à « onze miracles » dans son carnet. Il compte les miracles comme des tiercés.' },
        { s: 'narr', if: { flag: 's1_baton' }, t: 'Jean-Michel entre avec le bâton de parole en cerisier. Il vous le tend. « Commencez, je vous en prie. » Puis il le reprend aussitôt, par réflexe, et s’excuse.' },
        { s: 'narr', if: { flag: 's1_baton_pluie' }, t: 'Jean-Michel entre. On entend un « shhhhhh » discret dans sa sacoche. Le bâton de pluie l’accompagne partout, maintenant.' },
        { s: 'narr', if: { flag: 's1_tangente' }, t: 'Jean-Michel entre en levant l’index : « Le deuxième ferry ! » Puis il se ravise. « Non. Plus tard. Josiane m’a dit : d’abord le discours. »' },
        { s: 'narr', if: { flag: 's1_mime' }, t: 'Jean-Michel entre et mime « bonjour », « il fait froid » et « je me suis garé loin ». Puis il éclate de rire et reparle. Il dit que le mime, « c’était une phase ».' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Jean-Michel entre, vous serre la main, et vous demande comment vous allez. Puis il attend la réponse. Vraiment. C’est déstabilisant.' },
        { s: 'jm', m: 'content', t: 'Josiane expose ! À la médiathèque ! Quarante aquarelles ! Vernissage samedi, 18 h 30, il y aura du crémant !' },
        { s: 'jm', m: 'gene', t: 'Et on m’a demandé un petit discours. Trois minutes. Alors j’ai écrit. Ça fait quarante et une minutes. J’ai déjà coupé.' },
      ],
      fx: { clues: ['expo', 'discours'] },
      choices: [
        { t: 'Lisez-moi le début.', tag: 'curiosite', fx: { patience: -15, relation: 10, set: ['lecture'] }, next: 'lecture' },
        { t: 'De quoi parle votre discours ? En une phrase.', tag: 'direct', fx: { comprehension: 10, set: ['une_phrase'] }, next: 'une_phrase' },
        { t: 'Quarante et une minutes, c’est égoïste. C’est sa soirée, pas la vôtre.', tag: 'jugement', fx: { confiance: -15, relation: -10 }, next: 'une_phrase' },
      ],
    },
    lecture: {
      phase: 'discussion',
      lines: [
        { s: 'jm', m: 'content', t: '« Mesdames, messieurs, chers amis de l’aquarelle. Le 14 juillet 1987, sur le ferry de Dieppe à Newhaven, la mer était formée, et j’avais pris le menu du jour. »' },
        { s: 'jm', m: 'content', t: '« Le menu du jour, en 1987, sur ce ferry, comprenait un potage, et c’est là que… »' },
        { s: 'narr', t: 'Il en est à la page 2. Josiane n’est toujours pas apparue. Le potage, si.' },
      ],
      fx: { clues: ['ferry'] },
      choices: [
        { t: 'Jean-Michel. Josiane était sur ce ferry ?', tag: 'direct', fx: { comprehension: 10, set: ['pas_ferry'] }, next: 'une_phrase' },
        { t: 'Et ce potage, alors ?', tag: 'absurde', fx: { patience: -20, bienEtre: 10 }, next: 'potage' },
      ],
    },
    potage: {
      phase: 'discussion',
      lines: [
        { s: 'jm', m: 'rire', t: 'Poireau-pomme de terre ! Mais anglais ! Donc avec de la menthe ! Vous imaginez ? De la menthe ! Dans un potage ! J’ai commenté ça pendant quatre ans, à chaque dîner !' },
        { s: 'narr', t: 'Vous imaginez. Vous imaginez surtout Josiane, à chaque dîner, pendant quatre ans.' },
      ],
      next: 'une_phrase',
    },
    une_phrase: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'pensif', t: 'En une phrase ? Mais… je ne sais pas faire en une phrase. Si je fais une phrase, on va me trouver… petit. On va se demander ce que je fais là, à côté d’elle.' },
        { s: 'jm', m: 'triste', t: 'Ce sont ses aquarelles. Moi, je n’ai rien fait. Alors je parle, pour avoir fait quelque chose.' },
      ],
      fx: { clues: ['peur'] },
      choices: [
        { t: 'Vous avez peur, en parlant peu, de ne plus servir à rien.', tag: 'empathie', fx: { comprehension: 15, relation: 10, set: ['servir'] }, next: 'aquarelles' },
        { t: 'Qu’est-ce que vous voyez, vous, dans ses aquarelles ?', tag: 'curiosite', fx: { comprehension: 10, relation: 10, set: ['regarde'] }, next: 'aquarelles' },
        { t: 'Vous pourriez raconter le ferry en version courte ?', tag: 'conseil', fx: { patience: -10, comprehension: -5 }, next: 'aquarelles' },
      ],
    },
    aquarelles: {
      phase: 'exploration',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Ce que je vois… Elle peint les choses que personne ne regarde. Le marché de Dieppe, quand il est fini. Un banc vide. Notre cuisine, le matin, avant que je me lève.' },
        { s: 'jm', m: 'surpris', t: 'Avant que je me lève. Elle a peint le silence. Elle a peint… le moment où je ne parle pas encore.' },
        { s: 'narr', t: 'Il se tait. Il ne compte pas sur ses doigts. Il ne s’en rend même pas compte.' },
      ],
      fx: { bienEtre: 10, set: ['silence_vu'] },
      next: 'conclusion',
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'jm', m: 'neutre', t: 'Alors, le discours. Je garde quoi ? Je peux garder le potage ? Juste le potage ?' }],
      choices: [
        { t: 'Gardez une seule phrase. Sur ce que vous avez vu dans ses aquarelles. Et laissez parler les tableaux.', tag: 'direct', next: 'fin_phrase_b' },
        { t: 'Visez trois minutes, chrono en main. Que sur Josiane.', tag: 'conseil', next: 'fin_trois' },
        { t: 'Gardez tout : les gens viennent aussi pour vous entendre, vous êtes un professionnel.', tag: 'conseil', fx: { comprehension: -10 }, next: 'fin_conference' },
      ],
    },
    fin_phrase_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ any: [{ flag: 'servir' }, { flag: 'regarde' }] }, { gauge: 'confiance', min: 50 }] }, next: 'fin_phrase' }],
      else: 'fin_trois',
    },
    fin_phrase: {
      phase: 'conclusion',
      scene: 'confetti',
      lines: [
        { s: 'jm', m: 'pensif', t: 'Une phrase. Une seule. C’est la course la plus courte de ma carrière.' },
        { s: 'jm', m: 'content', t: 'Je crois que je l’ai. Je ne vous la dis pas. Elle est pour samedi. Pour elle.' },
      ],
      ending: 'phrase',
    },
    fin_trois: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'neutre', t: 'Trois minutes. Que sur Josiane. Pas de ferry. Pas de potage. Je vais m’entraîner avec mon chronomètre de champ de courses.' },
        { s: 'jm', m: 'rire', t: 'Si je dépasse, qu’on me sorte. Comme un cheval qui refuse l’obstacle.' },
      ],
      ending: 'trois',
    },
    fin_conference: {
      phase: 'conclusion',
      lines: [
        { s: 'jm', m: 'rire', t: 'Un professionnel ! Exactement ! Les gens viennent pour l’aquarelle, et ils repartent avec le ferry ! Deux pour le prix d’un !' },
        { s: 'narr', t: 'Il repart, le tapuscrit sous le bras, en répétant la première page dans l’escalier. Le potage résonne jusqu’au parking.' },
      ],
      ending: 'conference',
    },
  },
  endings: {
    phrase: {
      title: 'La plus courte course de sa carrière',
      kind: 'reussite',
      stars: 3,
      text: [
        'Samedi, à la médiathèque, Jean-Michel s’est levé, a pris le micro, et a dit : « Pendant quarante ans, j’ai commenté. Josiane, elle, a regardé. Regardez avec elle. » Puis il a rendu le micro.',
        'Il y a eu trois secondes de silence. Puis tout le monde a applaudi. Josiane pleurait. Le bibliothécaire a dit que c’était « le plus beau discours de l’histoire de la médiathèque ». Il a précisé : « et le plus court ».',
        'Jean-Michel a passé la soirée à côté de Josiane, à écouter les gens lui parler de ses tableaux. Il n’a parlé que pour dire « oui ». Il a bu quatre crémants. Il a dit que c’était le meilleur vernissage de sa vie, et il ne l’a dit qu’une fois.',
      ],
      diagnosis: 'Déplacement remarquable : la parole n’est plus utilisée pour exister, mais pour mettre l’autre en lumière. Très bel aboutissement.',
      invoice: '60 €. Plus une invitation au vernissage, et une aquarelle : votre fauteuil, vide, avec la lumière du matin. Titre : « Avant qu’il parle ».',
      reward: { icon: '🖼️', name: '« Avant qu’il parle »', desc: 'L’aquarelle de Josiane. Votre fauteuil, le matin. Elle dit que c’est « le portrait de Jean-Michel le plus ressemblant ».' },
    },
    trois: {
      title: 'Trois minutes et sept secondes',
      kind: 'progres',
      stars: 2,
      text: [
        'Jean-Michel a parlé trois minutes et sept secondes. Il a chronométré. Il s’en est excusé à la fin, pour les sept secondes. Le public a ri, gentiment.',
        'Il n’a parlé que de Josiane : de ses aquarelles, de ses débuts, de sa patience « surhumaine, et je sais de quoi je parle ». Il a juste glissé le mot « ferry », une fois. Josiane a souri.',
        'Ensuite, il a raconté le ferry à trois personnes au buffet. Mais seulement au buffet. C’est un progrès considérable.',
      ],
      diagnosis: 'Cadre extérieur bien respecté, l’attention est enfin tournée vers l’autre. La compulsion de parole se déplace, mais se contient.',
      invoice: '60 €. Avec un chronomètre de champ de courses en cadeau : « Pour vos patients bavards. Je sais que vous en avez au moins un. »',
      reward: { icon: '⏱️', name: 'Le chronomètre de l’hippodrome', desc: 'Il affiche 3 min 07. Jean-Michel l’a bloqué dessus. « Pour se souvenir que c’est possible. »' },
    },
    conference: {
      title: 'Le ferry, version longue',
      kind: 'rate',
      stars: 0,
      text: [
        'Le discours a duré quarante-huit minutes. Il y avait un nouveau passage, improvisé, sur le deuxième ferry. Le crémant a tiédi. Le bibliothécaire a éteint une lumière, puis deux.',
        'Josiane a été citée une fois, à la 46e minute, en tant que « ma femme, qui était restée à Dieppe ». Les gens sont repartis en parlant du potage à la menthe.',
        'Josiane a décroché ses aquarelles le soir même. Elle les a raccrochées le lendemain, parce qu’elle y tenait. Mais elle est allée dormir chez sa sœur.',
      ],
      diagnosis: 'La séance a conforté la parole comme mode d’existence. L’attention, encore une fois, a été prise à l’autre, et en public.',
      invoice: '60 €. Accompagnés du tapuscrit complet, « au cas où vous voudriez la version intégrale ». Vous ne voudrez pas.',
      reward: { icon: '📜', name: 'Le tapuscrit relié', desc: 'Quarante-huit minutes de discours. Page 2 : le potage. Page 41 : le deuxième ferry. Page 46 : Josiane, enfin.' },
    },
  },
}
