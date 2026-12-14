import type { Patient } from '../../../engine/types'
import { philippe } from '../philippe'

/**
 * PHILIPPE — Séance de suivi (semaine 2)
 * Il a repris les cours. Dans une copie, un élève de terminale, Lucas, a écrit en marge : « à quoi bon ».
 * Philippe s'y reconnaît, et ne sait pas quoi faire : il a peur d'en faire trop, ou pas assez.
 * Il faut l'aider à agir comme un adulte de confiance (en parler à l'élève, prévenir l'infirmière scolaire)
 * sans se perdre dans l'analyse, et sans porter ça tout seul.
 */
export const philippe2: Patient = {
  id: 'philippe2',
  suiteDe: 'philippe',
  name: 'Philippe Vernaison',
  age: '54 ans',
  job: 'Professeur de philosophie',
  archetype: 'Séance de suivi',
  motif: '« Reprise du travail ce lundi. Demande un rendez-vous “à propos d’une copie”. »',
  difficulty: 2,
  file: ['Deuxième rendez-vous. A repris ses cours de terminale, à mi-temps thérapeutique, en accord avec son médecin.'],
  characters: philippe.characters,
  decor: { time: 'matin', accent: '#7D6B9E', seat: 'fauteuil', props: [] },
  startGauges: { confiance: 45, bienEtre: 35, relation: 40 },
  clues: {
    copie: 'Dans une dissertation sur le bonheur, Lucas, 17 ans, a écrit en marge : « à quoi bon ».',
    miroir: 'Philippe s’est reconnu dans ces trois mots. Ça l’a bouleversé.',
    seul: 'Il croit devoir gérer ça seul : « C’est mon élève. »',
    relais: 'Il y a une infirmière scolaire au lycée, Mme Bonnefoy. Il ne lui a pas encore parlé.',
  },
  retour: {
    '*': [{ s: 'narr', t: 'Philippe est de retour. Il a une pile de copies sous le bras. Il dit qu’il les corrige « plus lentement qu’avant, mais mieux ».' }],
  },
  start: 'accueil',
  nodes: {
    accueil: {
      phase: 'accueil',
      minutes: 2,
      lines: [
        { s: 'narr', if: { flag: 's1_toasts' }, t: 'Philippe entre. Il sent le pain grillé. Il dit qu’Inès lui a appris : deux minutes trente, position 4. Il en parle comme d’une découverte métaphysique.' },
        { s: 'narr', if: { flag: 's1_lettre' }, t: 'Philippe entre. Une carte postale de Lyon dépasse de son Kierkegaard. Il la touche de temps en temps, comme pour vérifier qu’elle est toujours là.' },
        { s: 'narr', if: { flag: 's1_reflexion' }, t: 'Philippe entre. Il a l’air un peu moins fatigué. Il dit qu’il a « réfléchi, puis arrêté de réfléchir, puis appelé Inès ». Dans cet ordre.' },
        { s: 'narr', if: { flag: 's1_socrate' }, t: 'Philippe entre avec Spinoza sous le bras. Il le pose sur la table, puis, après une hésitation, le remet dans son sac. Il dit : « Pas aujourd’hui. »' },
        { s: 'narr', if: { flag: 's1_planning' }, t: 'Philippe entre. Il a arrêté le programme « sport, sommeil, fruits ». Il dit, avec un petit sourire, qu’il a gardé uniquement les fruits.' },
        { s: 'narr', if: { any: [{ flag: 's1_craquage' }, { not: 's1' }] }, t: 'Philippe entre et vous demande, avec une vraie délicatesse, si vous avez bien dormi. Personne ne vous pose jamais la question.' },
        { s: 'philippe', m: 'neutre', t: 'J’ai repris les cours ce matin. Mi-temps. Ça se passe… correctement. Les élèves m’ont fait une carte. Avec un grille-pain dessiné dessus. Je ne sais pas comment ils ont su.' },
        { s: 'philippe', m: 'pensif', t: 'Mais je viens pour autre chose. Une copie. Sur le bonheur. Un élève, Lucas, a écrit en marge, au crayon : « à quoi bon ». Trois mots. Puis il a rendu une copie très bien faite.' },
      ],
      fx: { clues: ['copie'] },
      choices: [
        { t: 'Et quand vous avez lu ces trois mots, qu’est-ce que ça vous a fait ?', tag: 'empathie', fx: { relation: 10, comprehension: 10 }, next: 'miroir' },
        { t: 'Qu’est-ce que vous savez de Lucas ?', tag: 'curiosite', fx: { comprehension: 10 }, next: 'lucas' },
        { t: '« À quoi bon », c’est très philosophique. C’est peut-être juste une réflexion.', tag: 'conseil', fx: { comprehension: -5, confiance: -5 }, next: 'juste_reflexion' },
      ],
    },
    juste_reflexion: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Peut-être. C’est ce que je me suis dit aussi. Puis je me suis souvenu que, il y a deux mois, j’aurais pu écrire ces trois mots. Et que tout le monde aurait pensé : « c’est un prof de philo, c’est normal ».' },
      ],
      next: 'miroir',
    },
    lucas: {
      phase: 'discussion',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'Bon élève. Discret. Il s’assoit au fond, près du radiateur. Depuis la rentrée de janvier, il dort en cours. Il a l’air… éteint. Ses copains font des blagues, il ne rit pas.' },
      ],
      next: 'miroir',
    },
    miroir: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'triste', t: 'Je me suis reconnu. Les trois mots. Le radiateur. Le fait d’avoir l’air de tenir debout. J’ai eu froid dans le dos.' },
        { s: 'philippe', m: 'pensif', t: 'Et depuis, je ne sais pas quoi faire. J’ai rédigé quatre versions d’une annotation en marge. Elles sont toutes trop longues. Il y a du Camus dans trois d’entre elles.' },
        { s: 'philippe', m: 'gene', t: 'C’est mon élève. Je me dis que c’est à moi de gérer. Seul. Comme pour moi.' },
      ],
      fx: { clues: ['miroir', 'seul'] },
      choices: [
        { t: 'Vous n’avez pas à gérer ça seul. Qui d’autre, au lycée, pourrait veiller sur Lucas ?', tag: 'direct', fx: { comprehension: 15, confiance: 10, set: ['relais'] }, next: 'relais' },
        { t: 'Vous vous êtes reconnu. Et vous, il y a deux mois, qu’est-ce qui vous aurait aidé ?', tag: 'curiosite', fx: { comprehension: 15, relation: 10, set: ['aide'] }, next: 'aide' },
        { t: 'Mettez-lui une bonne note, ça lui remontera le moral.', tag: 'conseil', fx: { comprehension: -15 }, next: 'fin_copie' },
      ],
    },
    aide: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Ce qui m’aurait aidé ? Que quelqu’un me demande, simplement, comment j’allais. Sans citation. Comme vous l’avez fait.' },
        { s: 'philippe', m: 'surpris', t: 'Et qu’on ne me laisse pas seul avec la réponse.' },
      ],
      next: 'relais',
    },
    relais: {
      phase: 'exploration',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Il y a Mme Bonnefoy. L’infirmière du lycée. Elle est formidable. Elle a un bocal de bonbons et une patience infinie. Les élèves l’adorent.' },
        { s: 'philippe', m: 'gene', t: 'Je ne lui ai pas parlé. J’avais peur de « dénoncer » Lucas. Ou de me tromper. Ou d’avoir l’air de projeter mes propres histoires sur un adolescent qui a juste mal dormi.' },
      ],
      fx: { clues: ['relais'] },
      choices: [
        { t: 'Ce n’est pas dénoncer, c’est veiller. Lui parler, à lui, et prévenir Mme Bonnefoy, c’est le meilleur des deux mondes.', tag: 'direct', fx: { comprehension: 10, confiance: 10, set: ['plan'] }, next: 'conclusion' },
        { t: 'Et si vous vous trompiez ? Ce serait grave ?', tag: 'curiosite', fx: { comprehension: 10, relation: 5, set: ['plan'] }, next: 'conclusion' },
      ],
    },
    conclusion: {
      phase: 'conclusion',
      lines: [{ s: 'philippe', m: 'neutre', t: 'Bien. Alors, concrètement… je fais quoi, demain, en cours ?' }],
      choices: [
        { t: 'Gardez Lucas deux minutes à la fin du cours. Demandez-lui comment il va. Puis allez voir Mme Bonnefoy.', tag: 'empathie', next: 'fin_eleve_b' },
        { t: 'Écrivez-lui une annotation. Courte. Sans Camus.', tag: 'ecoute', next: 'fin_annotation' },
        { t: 'Faites un cours sur le sens de la vie. Il comprendra le message.', tag: 'absurde', fx: { comprehension: -10 }, next: 'fin_copie' },
      ],
    },
    fin_eleve_b: {
      phase: 'conclusion',
      lines: [],
      branch: [{ if: { all: [{ flag: 'plan' }, { gauge: 'relation', min: 45 }] }, next: 'fin_eleve' }],
      else: 'fin_annotation',
    },
    fin_eleve: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Deux minutes. « Comment tu vas ? » Et Mme Bonnefoy. Pas de dissertation. Pas d’enquête. Juste un adulte qui remarque.' },
        { s: 'philippe', m: 'content', t: 'C’est drôle. Je viens de me prescrire, pour lui, exactement ce dont j’avais besoin. Il y a sûrement une citation là-dessus. Je ne la chercherai pas.' },
      ],
      ending: 'eleve',
    },
    fin_annotation: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'pensif', t: 'Une annotation courte. « Lucas, j’ai lu tes trois mots. Ma porte est ouverte. » …Oui. C’est un début.' },
        { s: 'philippe', m: 'neutre', t: 'Et si dans une semaine il est toujours éteint, j’irai voir Mme Bonnefoy. Promis.' },
      ],
      ending: 'annotation',
    },
    fin_copie: {
      phase: 'conclusion',
      lines: [
        { s: 'philippe', m: 'neutre', t: 'Bon. Oui. Peut-être. Une bonne note, un bon cours… C’est ce que je sais faire.' },
        { s: 'narr', t: 'Il repart avec sa pile de copies. Vous avez l’impression d’avoir laissé un adolescent tout seul près d’un radiateur. Ça vous trotte dans la tête toute la soirée.' },
      ],
      ending: 'copie',
    },
  },
  endings: {
    eleve: {
      title: 'Deux minutes après la sonnerie',
      kind: 'reussite',
      stars: 3,
      text: [
        'Philippe a gardé Lucas deux minutes après le cours. Il a demandé : « Comment tu vas, vraiment ? » Lucas a haussé les épaules. Puis il a dit que ses parents se séparaient, qu’il ne dormait plus, et que personne ne s’en était aperçu.',
        'Philippe l’a accompagné jusqu’au bureau de Mme Bonnefoy, qui a pris le relais avec ses bonbons et sa patience infinie. Lucas est suivi, maintenant. Il va mieux. Il s’est remis à rire aux blagues de ses copains, même les nulles.',
        'Le mois suivant, dans une copie, Lucas a écrit en marge : « merci m’sieur ». Philippe l’a mise dans le Kierkegaard, à côté de la carte d’Inès.',
      ],
      diagnosis: 'Philippe a transformé sa propre traversée en attention pour un autre, sans s’y perdre et sans rester seul : il a passé le relais. Signe très encourageant de rétablissement.',
      invoice: '60 €. Plus un bonbon du bocal de Mme Bonnefoy, « pour la docteure qui veille sur ceux qui veillent ».',
      reward: { icon: '🍭', name: 'Le bonbon de Mme Bonnefoy', desc: 'Goût fraise. Elle en donne aux élèves, aux profs, et désormais à vous.' },
    },
    annotation: {
      title: 'Ma porte est ouverte',
      kind: 'progres',
      stars: 2,
      text: [
        'Philippe a écrit l’annotation : « Lucas, j’ai lu tes trois mots. Ma porte est ouverte. » Sans Camus. Ça lui a demandé un effort considérable.',
        'Lucas n’est pas venu tout de suite. Au bout d’une semaine, voyant qu’il dormait encore en cours, Philippe est allé voir Mme Bonnefoy, comme promis. Lucas est maintenant accompagné.',
        'Philippe a compris qu’il n’avait pas à tout porter. Il a eu un peu de mal. Il s’entraîne.',
      ],
      diagnosis: 'Bonne intuition, mise en œuvre prudente. L’essentiel est fait : l’élève n’est plus seul, et Philippe non plus.',
      invoice: '60 €. Réglés avec une copie corrigée en guise de marque-page. 16/20. « Très bonne réflexion personnelle. »',
      reward: { icon: '🚪', name: 'La porte ouverte', desc: 'Un petit panneau que Philippe a accroché à son bureau du lycée : « Ouvert. Même pour parler d’autre chose que de Kant. »' },
    },
    copie: {
      title: '14/20, peut mieux faire',
      kind: 'rate',
      stars: 0,
      text: [
        'Philippe a mis 14 à Lucas, avec un commentaire très juste sur Camus. Lucas a regardé la note, puis il a rangé la copie, et il est retourné près du radiateur.',
        'C’est la CPE qui, trois semaines plus tard, a remarqué que Lucas n’allait pas bien. Philippe s’en est beaucoup voulu. Il est revenu vous voir pour en parler.',
        'Lucas est suivi, maintenant. Philippe a appris, un peu durement, qu’on ne répond pas à « à quoi bon » avec une note.',
      ],
      diagnosis: 'Réponse intellectuelle à une détresse possible. Il fallait encourager le lien direct et le relais vers l’infirmière scolaire.',
      invoice: '60 €. Payés en silence. Philippe a dit, en partant : « J’aurais dû demander. »',
      reward: { icon: '📝', name: 'La copie de Lucas', desc: 'Trois mots au crayon dans la marge, presque effacés. Ils rappellent qu’il faut toujours demander.' },
    },
  },
}
