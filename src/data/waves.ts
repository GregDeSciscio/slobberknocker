import type { WaveConfig } from '../types/game';

export const WAVES: WaveConfig[] = [
  // Wave 1: Tutorial — a couple jobbers
  {
    waveNum: 1,
    enemySpawns: [{ type: 'jobber', count: 2 }],
    spawnDelay: 2000,
    spawnPattern: 'staggered',
    isBossWave: false,
  },
  // Wave 2: More jobbers
  {
    waveNum: 2,
    enemySpawns: [{ type: 'jobber', count: 4 }],
    spawnDelay: 1500,
    spawnPattern: 'staggered',
    isBossWave: false,
  },
  // Wave 3: Introduce midcarders
  {
    waveNum: 3,
    enemySpawns: [
      { type: 'jobber', count: 3 },
      { type: 'midcarder', count: 1 },
    ],
    spawnDelay: 1500,
    spawnPattern: 'random',
    isBossWave: false,
  },
  // Wave 4: Mixed
  {
    waveNum: 4,
    enemySpawns: [
      { type: 'jobber', count: 4 },
      { type: 'midcarder', count: 2 },
    ],
    spawnDelay: 1200,
    spawnPattern: 'random',
    isBossWave: false,
  },
  // Wave 5: Introduce heavyweight
  {
    waveNum: 5,
    enemySpawns: [
      { type: 'jobber', count: 3 },
      { type: 'midcarder', count: 2 },
      { type: 'heavyweight', count: 1 },
    ],
    spawnDelay: 1200,
    spawnPattern: 'grouped',
    isBossWave: false,
  },
  // Wave 6–9: Escalation
  {
    waveNum: 6,
    enemySpawns: [
      { type: 'jobber', count: 5 },
      { type: 'midcarder', count: 3 },
    ],
    spawnDelay: 1000,
    spawnPattern: 'random',
    isBossWave: false,
  },
  {
    waveNum: 7,
    enemySpawns: [
      { type: 'midcarder', count: 4 },
      { type: 'heavyweight', count: 1 },
    ],
    spawnDelay: 1000,
    spawnPattern: 'staggered',
    isBossWave: false,
  },
  {
    waveNum: 8,
    enemySpawns: [
      { type: 'jobber', count: 6 },
      { type: 'midcarder', count: 3 },
      { type: 'heavyweight', count: 2 },
    ],
    spawnDelay: 800,
    spawnPattern: 'random',
    isBossWave: false,
  },
  {
    waveNum: 9,
    enemySpawns: [
      { type: 'midcarder', count: 5 },
      { type: 'heavyweight', count: 3 },
    ],
    spawnDelay: 800,
    spawnPattern: 'grouped',
    isBossWave: false,
  },
  // Wave 10: Boss wave
  {
    waveNum: 10,
    enemySpawns: [{ type: 'ricky-mayhem', count: 1 }],
    spawnDelay: 0,
    spawnPattern: 'random',
    isBossWave: true,
  },
];
