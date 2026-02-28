import Phaser from 'phaser';

export class Projectile extends Phaser.Physics.Arcade.Sprite {
  public damage = 0;
  public knockbackForce = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    if (!scene.textures.exists('projectile-placeholder')) {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0xffffff, 1);
      graphics.fillCircle(3, 3, 3);
      graphics.generateTexture('projectile-placeholder', 6, 6);
      graphics.destroy();
    }

    super(scene, x, y, 'projectile-placeholder');

    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  fire(
    x: number,
    y: number,
    dirX: number,
    dirY: number,
    speed: number,
    damage: number,
    knockback: number,
  ): void {
    this.setPosition(x, y);
    this.setActive(true);
    this.setVisible(true);

    this.damage = damage;
    this.knockbackForce = knockback;

    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = true;
    body.setVelocity(dirX * speed, dirY * speed);
  }

  deactivate(): void {
    this.setActive(false);
    this.setVisible(false);
    const body = this.body as Phaser.Physics.Arcade.Body;
    body.enable = false;
    body.setVelocity(0, 0);
  }

  preUpdate(time: number, delta: number): void {
    super.preUpdate(time, delta);

    if (!this.active) return;

    // Deactivate if off-screen
    const cam = this.scene.cameras.main;
    if (
      this.x < cam.scrollX - 50 ||
      this.x > cam.scrollX + cam.width + 50 ||
      this.y < cam.scrollY - 50 ||
      this.y > cam.scrollY + cam.height + 50
    ) {
      this.deactivate();
    }
  }
}
