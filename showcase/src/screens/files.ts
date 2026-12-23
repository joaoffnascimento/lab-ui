import type { EIconName } from '@joaoffnascimento/lab-ui';

export interface ISampleFile {
  readonly name: string;
  readonly icon: EIconName;
  readonly size: string;
  readonly state: 'uploading' | 'paused' | 'done' | 'failed';
  readonly percent: number;
  readonly detail: string;
}

export const UPLOADS: ReadonlyArray<ISampleFile> = [
  { name: 'field-recording-04.wav', icon: 'music', size: '812 MB', state: 'uploading', percent: 64, detail: '18 MB/s' },
  {
    name: 'interview-raw.webm',
    icon: 'camera',
    size: '1.4 GB',
    state: 'paused',
    percent: 37,
    detail: 'Waiting for you',
  },
  { name: 'site-photos.zip', icon: 'folder', size: '236 MB', state: 'failed', percent: 12, detail: 'Connection lost' },
];

export const STORED: ReadonlyArray<readonly [string, string, string]> = [
  ['storyboard.pdf', '20/11/2026', '4.2 MB'],
  ['theme-song.ogg', '18/11/2026', '2.1 MB'],
  ['rough-cut.mp4', '12/11/2026', '690 MB'],
  ['credits.txt', '03/11/2026', '2 KB'],
];
