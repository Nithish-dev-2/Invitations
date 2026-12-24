/**
 * Structured metadata for the Opening Hero, media paths, formal names, and Thank You finale.
 */
import { invitation, names } from './content';
import kkOriginalUrl from '../assets/celebrations/kk-original.webp';

const groomFormal = `Dr. ${invitation.groom}`;
const brideFormal = `Dr. ${invitation.bride}`;
const displayPair = names;
const displayPairFormal = `${groomFormal} ${invitation.join} ${brideFormal}`;

export const WEDDING_DETAILS = {
  couple: {
    displayPair,
    displayPairFormal,
  },
  assets: {
    introVideo: '/invitation-25/assets/intro.mp4',
    introPoster: '/invitation-25/assets/intro-poster.webp',
    introEnd: '/invitation-25/assets/intro-end.webp',
    tapPlaque: '/invitation-25/assets/tap-plaque.webp',
    coupleBgPlate: '/invitation-25/assets/couple-bg-plate.webp',
    coupleFg: '/invitation-25/assets/couple-fg.png',
    monogram: kkOriginalUrl,
    music: '/invitation-25/assets/music.mp3',
  },
  closing: {
    headingLines: ['Thank', 'You'] as const,
    verse:
      'Your love, prayers and blessings\nmean the world to us.\nThank you for being\npart of our story.',
    loveNote: 'With all our love,',
    signOff: displayPair,
    familySignOff: '& our families',
    defaultBlessing: 'May your sacred union be blessed with endless joy, harmony & grace.',
  },
};
