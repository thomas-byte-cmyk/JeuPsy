import type { Ending } from '../engine/types'

/** Fins partagées par tous les patients (un patient peut les redéfinir dans ses propres endings). */
export const COMMON_ENDINGS: Record<string, Ending> = {
  craquage: {
    title: 'La psy a besoin d’une psy',
    kind: 'gene',
    stars: 0,
    text: [
      'Votre jauge de patience vient d’atteindre zéro. Vous vous entendez dire, d’une voix très calme : « Et si on parlait un peu de MOI, pour changer ? »',
      'Le patient vous écoute pendant vingt minutes. Il hoche la tête. Il vous tend un mouchoir. À la fin, il vous dit que c’était très riche.',
      'Il a payé quand même. Vous, vous avez pris rendez-vous chez votre superviseuse.',
    ],
    diagnosis: 'Transfert inversé, stade avancé. Recommandation : tisane, plaid, et une série sans aucun dialogue.',
    invoice: 'Le patient a laissé 60 € et un pourboire « pour votre propre suivi ».',
    reward: { icon: '🫖', name: 'La tisane de survie', desc: 'Camomille-tilleul. Ne résout rien, mais c’est chaud.' },
  },
}
