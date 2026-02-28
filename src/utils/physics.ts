import Phaser from 'phaser';

/**
 * Calculate knockback force using Smash Bros-style scaling.
 * Force increases with the target's accumulated damage percentage.
 */
export function calculateKnockbackForce(
  baseKnockback: number,
  targetDamagePercent: number,
  targetResistance: number,
): number {
  const damageMultiplier = 1 + targetDamagePercent / 100;
  const resistMultiplier = 1 - targetResistance;
  return baseKnockback * damageMultiplier * resistMultiplier;
}

/**
 * Get a normalized direction vector from one point to another.
 */
export function getDirection(
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
): Phaser.Math.Vector2 {
  return new Phaser.Math.Vector2(toX - fromX, toY - fromY).normalize();
}

/**
 * Check if a point is outside the ring boundary.
 */
export function isOutOfRing(
  x: number,
  y: number,
  ringBounds: Phaser.Geom.Rectangle,
): boolean {
  return !ringBounds.contains(x, y);
}
