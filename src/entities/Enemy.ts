import Phaser from 'phaser';
import type { EnemyConfig } from '../types/game';
import type { Player } from './Player';

export class Enemy extends Phaser.Physics.Arcade.Sprite {
  public damagePercent = 0;
  public knockbackResistance = 0;
  public hp = 0;
  public config!: EnemyConfig;
  public attackCooldownRemaining = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    // Placeholder texture
    if (!scene.textures.exists('enemy-placeholder')) {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0xff4444, 1);
      graphics.fillRect(0, 0, 12, 16);
      graphics.generateTexture('enemy-placeholder', 12, 16);
      graphics.destroy();
    }

    super(scene, x, y, 'enemy-placeholder');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setSize(10, 14);
    body.setDrag(150, 150);
  }

  activate(config: EnemyConfig, x: number, y: number): void {
    this.config = config;
    this.hp = config.hp;
    this.knockbackResistance = config.knockbackResistance;
    this.damagePercent = 0;
    this.attackCooldownRemaining = config.attackCooldown;

    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = true;
  }

  deactivate(): void {
    this.setActive(false);
    this.setVisible(false);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = false;
    body.setVelocity(0, 0);
  }

  takeDamage(damage: number): void {
    this.hp -= damage;
    this.damagePercent += damage;

    if (this.hp <= 0) {
      this.hp = 0;
    }
  }

  applyKnockback(direction: Phaser.Math.Vector2, force: number): void {
    const effectiveForce = force * (1 - this.knockbackResistance);
    const scaledForce = effectiveForce * (1 + this.damagePercent / 100);

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(
      direction.x * scaledForce,
      direction.y * scaledForce,
    );
  }

  isRingedOut(ringBounds: Phaser.Geom.Rectangle): boolean {
    return !ringBounds.contains(this.x, this.y);
  }

  isDead(): boolean {
    return this.hp <= 0;
  }

  updateAI(player: Player, delta: number): void {
    if (!this.active) return;

    const body = this.body as Phaser.Physics.Arcade.Body;

    // Skip chase while still sliding from knockback
    const velocity = body.velocity.length();
    if (velocity > 30) return;

    // Direction toward player
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Attack if in range and cooldown ready
    if (dist <= this.config.attackRange && this.attackCooldownRemaining <= 0) {
      this.attackCooldownRemaining = this.config.attackCooldown;
      this.scene.events.emit('enemy-attack', this, player);
      return;
    }

    // Chase player
    if (dist > 0) {
      const nx = dx / dist;
      const ny = dy / dist;
      body.setVelocity(nx * this.config.speed, ny * this.config.speed);
    }
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);

    if (!this.active) return;

    // Reduce attack cooldown
    if (this.attackCooldownRemaining > 0) {
      this.attackCooldownRemaining -= delta;
    }
  }
}
