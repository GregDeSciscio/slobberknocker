import type { PersistentState } from '../types/game';
import { loadState, saveState } from '../utils/storage';

const DEFAULT_STATE: PersistentState = {
  currency: 0,
  unlockedClasses: ['high-flyer'],
  unlockedTitles: [],
  highestWave: 0,
  totalRuns: 0,
  totalKills: 0,
  totalRingOuts: 0,
};

export class ProgressionSystem {
  private state: PersistentState;

  constructor() {
    this.state = loadState<PersistentState>('progression', DEFAULT_STATE);
  }

  save(): void {
    saveState('progression', this.state);
  }

  addCurrency(amount: number): void {
    this.state.currency += amount;
    this.save();
  }

  getCurrency(): number {
    return this.state.currency;
  }

  unlockClass(classId: string): void {
    if (!this.state.unlockedClasses.includes(classId)) {
      this.state.unlockedClasses.push(classId);
      this.save();
    }
  }

  isClassUnlocked(classId: string): boolean {
    return this.state.unlockedClasses.includes(classId);
  }

  unlockTitle(titleId: string): void {
    if (!this.state.unlockedTitles.includes(titleId)) {
      this.state.unlockedTitles.push(titleId);
      this.save();
    }
  }

  recordRunEnd(kills: number, ringOuts: number, wavesCleared: number): void {
    this.state.totalRuns++;
    this.state.totalKills += kills;
    this.state.totalRingOuts += ringOuts;
    if (wavesCleared > this.state.highestWave) {
      this.state.highestWave = wavesCleared;
    }
    this.save();
  }

  getState(): Readonly<PersistentState> {
    return this.state;
  }
}
