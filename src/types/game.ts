export type WeightClass = 'light' | 'medium' | 'heavy' | 'super-heavy';
export type MoveType = 'strike' | 'grapple' | 'aerial';
export type SpawnPattern = 'random' | 'staggered' | 'grouped';

export interface ClassData {
  id: string;
  name: string;
  spriteKey: string;
  baseHP: number;
  moveSpeed: number;
  knockbackPower: number;
  knockbackResistance: number;
  weight: WeightClass;
  startingMoveId: string;
  passive: string;
  unlockedByDefault: boolean;
}

export interface Move {
  id: string;
  name: string;
  type: MoveType;
  baseDamage: number;
  baseKnockback: number;
  cooldown: number;
  range: number;
  hitRadius: number;
  animation: string;
  maxLevel: number;
  effects: string[];
}

export interface EnemyConfig {
  key: string;
  name: string;
  hp: number;
  speed: number;
  damage: number;
  knockbackPower: number;
  knockbackResistance: number;
  weight: WeightClass;
  spriteKey: string;
  xpReward: number;
  attackCooldown: number;
  attackRange: number;
}

export interface WaveConfig {
  waveNum: number;
  enemySpawns: EnemySpawn[];
  spawnDelay: number;
  spawnPattern: SpawnPattern;
  isBossWave: boolean;
}

export interface EnemySpawn {
  type: string;
  count: number;
}

export interface Title {
  id: string;
  name: string;
  bossId: string;
  rewards: string[];
}

export interface UpgradeOption {
  id: string;
  name: string;
  description: string;
  type: 'move-unlock' | 'move-upgrade' | 'stat-boost';
  moveId?: string;
  statKey?: string;
  statValue?: number;
}

export interface RunState {
  classId: string;
  currentWave: number;
  playerHP: number;
  playerMaxHP: number;
  damagePercent: number;
  xp: number;
  level: number;
  xpToNextLevel: number;
  moves: PlayerMove[];
  kills: number;
  ringOuts: number;
  elapsed: number;
}

export interface PlayerMove {
  moveId: string;
  level: number;
  cooldownRemaining: number;
}

export interface PersistentState {
  currency: number;
  unlockedClasses: string[];
  unlockedTitles: string[];
  highestWave: number;
  totalRuns: number;
  totalKills: number;
  totalRingOuts: number;
}
