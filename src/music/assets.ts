import type { AudioSource } from 'expo-audio';

declare const require: (assetPath: string) => number;
const audio01 = require('./audio/demo-01.wav');
const artwork01 = require('./artwork/demo-01.png');
const audio02 = require('./audio/demo-02.wav');
const artwork02 = require('./artwork/demo-02.png');
const audio03 = require('./audio/demo-03.wav');
const artwork03 = require('./artwork/demo-03.png');
const audio04 = require('./audio/demo-04.wav');
const artwork04 = require('./artwork/demo-04.png');
const audio05 = require('./audio/demo-05.wav');
const artwork05 = require('./artwork/demo-05.png');
const audio06 = require('./audio/demo-06.wav');
const artwork06 = require('./artwork/demo-06.png');
const audio07 = require('./audio/demo-07.wav');
const artwork07 = require('./artwork/demo-07.png');
const audio08 = require('./audio/demo-08.wav');
const artwork08 = require('./artwork/demo-08.png');
const audio09 = require('./audio/demo-09.wav');
const artwork09 = require('./artwork/demo-09.png');
const audio10 = require('./audio/demo-10.wav');
const artwork10 = require('./artwork/demo-10.png');
const audio11 = require('./audio/demo-11.wav');
const artwork11 = require('./artwork/demo-11.png');
const audio12 = require('./audio/demo-12.wav');
const artwork12 = require('./artwork/demo-12.png');
const audio13 = require('./audio/demo-13.wav');
const artwork13 = require('./artwork/demo-13.png');
const audio14 = require('./audio/demo-14.wav');
const artwork14 = require('./artwork/demo-14.png');
const audio15 = require('./audio/demo-15.wav');
const artwork15 = require('./artwork/demo-15.png');
const audio16 = require('./audio/demo-16.wav');
const artwork16 = require('./artwork/demo-16.png');
const audio17 = require('./audio/demo-17.wav');
const artwork17 = require('./artwork/demo-17.png');
const audio18 = require('./audio/demo-18.wav');
const artwork18 = require('./artwork/demo-18.png');
const audio19 = require('./audio/demo-19.wav');
const artwork19 = require('./artwork/demo-19.png');
const audio20 = require('./audio/demo-20.wav');
const artwork20 = require('./artwork/demo-20.png');

const audioAssets: Record<string, AudioSource> = {
  'audio/demo-01.wav': audio01,
  'audio/demo-02.wav': audio02,
  'audio/demo-03.wav': audio03,
  'audio/demo-04.wav': audio04,
  'audio/demo-05.wav': audio05,
  'audio/demo-06.wav': audio06,
  'audio/demo-07.wav': audio07,
  'audio/demo-08.wav': audio08,
  'audio/demo-09.wav': audio09,
  'audio/demo-10.wav': audio10,
  'audio/demo-11.wav': audio11,
  'audio/demo-12.wav': audio12,
  'audio/demo-13.wav': audio13,
  'audio/demo-14.wav': audio14,
  'audio/demo-15.wav': audio15,
  'audio/demo-16.wav': audio16,
  'audio/demo-17.wav': audio17,
  'audio/demo-18.wav': audio18,
  'audio/demo-19.wav': audio19,
  'audio/demo-20.wav': audio20,
};

const artworkAssets: Record<string, number> = {
  'artwork/demo-01.png': artwork01,
  'artwork/demo-02.png': artwork02,
  'artwork/demo-03.png': artwork03,
  'artwork/demo-04.png': artwork04,
  'artwork/demo-05.png': artwork05,
  'artwork/demo-06.png': artwork06,
  'artwork/demo-07.png': artwork07,
  'artwork/demo-08.png': artwork08,
  'artwork/demo-09.png': artwork09,
  'artwork/demo-10.png': artwork10,
  'artwork/demo-11.png': artwork11,
  'artwork/demo-12.png': artwork12,
  'artwork/demo-13.png': artwork13,
  'artwork/demo-14.png': artwork14,
  'artwork/demo-15.png': artwork15,
  'artwork/demo-16.png': artwork16,
  'artwork/demo-17.png': artwork17,
  'artwork/demo-18.png': artwork18,
  'artwork/demo-19.png': artwork19,
  'artwork/demo-20.png': artwork20,
};

export function getAudioAsset(path: string): AudioSource | null {
  return audioAssets[path] ?? null;
}

export function getArtworkAsset(path: string): number | null {
  return artworkAssets[path] ?? null;
}
