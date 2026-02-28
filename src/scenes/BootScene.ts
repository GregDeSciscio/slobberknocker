import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload(): void {
    // Loading bar
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    const barWidth = 200;
    const barHeight = 10;

    const progressBar = this.add.graphics();
    const progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(
      (width - barWidth) / 2,
      (height - barHeight) / 2,
      barWidth,
      barHeight,
    );

    this.load.on('progress', (value: number) => {
      progressBar.clear();
      progressBar.fillStyle(0xffffff, 1);
      progressBar.fillRect(
        (width - barWidth) / 2 + 2,
        (height - barHeight) / 2 + 2,
        (barWidth - 4) * value,
        barHeight - 4,
      );
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
    });

    // TODO: Load actual sprite atlases and audio here
    // this.load.atlas('player', 'assets/sprites/player.png', 'assets/sprites/player.json');
    // this.load.atlas('enemies', 'assets/sprites/enemies.png', 'assets/sprites/enemies.json');
  }

  create(): void {
    this.scene.start('MenuScene');
  }
}
