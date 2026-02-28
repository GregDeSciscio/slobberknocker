import Phaser from 'phaser';

interface ResultsData {
  victory: boolean;
  kills: number;
  ringOuts: number;
  wavesCleared: number;
  elapsed: number;
}

export class ResultsScene extends Phaser.Scene {
  private results!: ResultsData;

  constructor() {
    super({ key: 'ResultsScene' });
  }

  init(data: ResultsData): void {
    this.results = data;
  }

  create(): void {
    const { width, height } = this.cameras.main;

    const title = this.results.victory ? 'VICTORY!' : 'ELIMINATED';
    const titleColor = this.results.victory ? '#ffcc00' : '#ff4444';

    this.add
      .text(width / 2, 20, title, {
        fontSize: '14px',
        color: titleColor,
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    // Stats
    const stats = [
      `Waves Cleared: ${this.results.wavesCleared}`,
      `Kills: ${this.results.kills}`,
      `Ring-Outs: ${this.results.ringOuts}`,
      `Time: ${Math.floor(this.results.elapsed / 1000)}s`,
    ];

    stats.forEach((stat, i) => {
      this.add
        .text(width / 2, 50 + i * 14, stat, {
          fontSize: '7px',
          color: '#ffffff',
          fontFamily: 'monospace',
        })
        .setOrigin(0.5);
    });

    // Retry button
    const retryText = this.add
      .text(width / 2, height - 30, 'RETRY', {
        fontSize: '10px',
        color: '#00ff00',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    retryText.on('pointerover', () => retryText.setColor('#ffffff'));
    retryText.on('pointerout', () => retryText.setColor('#00ff00'));
    retryText.on('pointerdown', () => {
      this.scene.start('CharacterSelectScene');
    });

    // Menu button
    const menuText = this.add
      .text(width / 2, height - 15, 'MENU', {
        fontSize: '8px',
        color: '#aaaaaa',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    menuText.on('pointerover', () => menuText.setColor('#ffffff'));
    menuText.on('pointerout', () => menuText.setColor('#aaaaaa'));
    menuText.on('pointerdown', () => {
      this.scene.start('MenuScene');
    });
  }
}
