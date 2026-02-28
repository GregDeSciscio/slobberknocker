import type { ClassData } from '../types/game';

export const CLASSES: Record<string, ClassData> = {
  'high-flyer': {
    id: 'high-flyer',
    name: 'High-Flyer',
    spriteKey: 'player-high-flyer',
    baseHP: 80,
    moveSpeed: 120,
    knockbackPower: 1.0,
    knockbackResistance: 0.1,
    weight: 'light',
    startingMoveId: 'jab',
    passive: 'Aerial moves deal 20% more knockback',
    unlockedByDefault: true,
  },
};
