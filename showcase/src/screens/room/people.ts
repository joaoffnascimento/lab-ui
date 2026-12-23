import type { EIconName } from '@joaoffnascimento/lab-ui';

export interface IPerson {
  readonly name: string;
  readonly initials: string;
  readonly hue: string;
  readonly isSpeaking?: boolean;
  readonly isMuted?: boolean;
  readonly isCameraOff?: boolean;
  readonly isHost?: boolean;
}

export const CALL: ReadonlyArray<IPerson> = [
  { name: 'Marina Duarte', initials: 'MD', hue: '#2c4a6b', isSpeaking: true, isHost: true },
  { name: 'Rafael Nunes', initials: 'RN', hue: '#5a3d52' },
  { name: 'Júlia Prado', initials: 'JP', hue: '#2f5446', isMuted: true },
  { name: 'Otávio Reis', initials: 'OR', hue: '#4a4a2c', isCameraOff: true },
  { name: 'You', initials: 'CL', hue: '#3b3f63' },
];

export const SPEAKERS: ReadonlyArray<IPerson> = [
  { name: 'Lia Campos', initials: 'LC', hue: '#2c4a6b', isHost: true, isSpeaking: true },
  { name: 'Davi Moura', initials: 'DM', hue: '#5a3d52', isMuted: true },
  { name: 'Nina Sales', initials: 'NS', hue: '#2f5446' },
];

export const AUDIENCE = ['Bento Alves', 'Cora Lins', 'Enzo Farias', 'Maitê Rocha', 'Ravi Teles'];
export const HANDS = ['Cora Lins', 'Ravi Teles', 'Bento Alves'];

export interface IMessage {
  readonly author: string;
  readonly time: string;
  readonly body: string;
  readonly isOwn?: boolean;
  readonly isFollow?: boolean;
}

export const MESSAGES: ReadonlyArray<IMessage> = [
  { author: 'Rafael Nunes', time: '14:02', body: 'Can everyone see the new storyboard?' },
  { author: 'Rafael Nunes', time: '14:02', body: 'Page three changed the most.', isFollow: true },
  { author: 'You', time: '14:03', body: 'Yes. The night scene reads much better now.', isOwn: true },
  { author: 'Júlia Prado', time: '14:04', body: 'My mic is off, the dog is barking. Agreed on page three.' },
];

export const ICON_OF_BADGE: Record<'muted' | 'host' | 'hand', readonly [EIconName, string]> = {
  muted: ['mic-off', 'Microphone off'],
  host: ['crown', 'Host'],
  hand: ['hand', 'Hand raised'],
};
