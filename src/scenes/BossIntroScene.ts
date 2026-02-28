import Phaser from 'phaser';

export class BossIntroScene extends Phaser.Scene {
  private bossName = '';

  constructor() {
    super({ key: 'BossIntroScene' });
  }

  init(data: { bossName: string }): void {
    this.bossName = data.bossName;
  }

  create(): void {
    const { width, height } = this.cameras.main;

    // Dark background
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000);

    // Boss entrance text
    const nameText = this.add
      .text(width / 2, height / 2, this.bossName, {
        fontSize: '14px',
        color: '#ff4444',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5)
      .setAlpha(0);

    // Entrance animation
    this.tweens.add({
      targets: nameText,
      alpha: 1,
      scaleX: 1.2,
      scaleY: 1.2,
      duration: 1000,
      ease: 'Power2',
      yoyo: true,
      hold: 1000,
      onComplete: () => {
        // Screen shake for pyro effect
        this.cameras.main.shake(300, 0.01);
        this.time.delayedCall(500, () => {
          this.scene.resume('ArenaScene');
          this.scene.stop();
        });
      },
    });

    // TODO: Play boss entrance theme
  }
}
