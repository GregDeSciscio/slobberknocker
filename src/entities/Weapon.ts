import Phaser from 'phaser';

export class Weapon extends Phaser.Physics.Arcade.Sprite {
  public weaponType = '';
  public usesRemaining = 0;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    if (!scene.textures.exists('weapon-placeholder')) {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0xffaa00, 1);
      graphics.fillRect(0, 0, 8, 8);
      graphics.generateTexture('weapon-placeholder', 8, 8);
      graphics.destroy();
    }

    super(scene, x, y, 'weapon-placeholder');

    scene.add.existing(this);
    scene.physics.add.existing(this);
  }

  activate(type: string, x: number, y: number, uses: number): void {
    this.weaponType = type;
    this.usesRemaining = uses;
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
  }

  use(): number {
    this.usesRemaining--;
    if (this.usesRemaining <= 0) {
      this.deactivate();
    }
    return this.usesRemaining;
  }
}
