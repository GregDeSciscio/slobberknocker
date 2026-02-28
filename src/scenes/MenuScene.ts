import Phaser from 'phaser';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create(): void {
    const { width, height } = this.cameras.main;

    this.add
      .text(width / 2, height / 3, 'SLOBBERKNOCKER', {
        fontSize: '16px',
        color: '#ffffff',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    const playText = this.add
      .text(width / 2, height / 2, 'PLAY', {
        fontSize: '10px',
        color: '#ffcc00',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    playText.on('pointerover', () => playText.setColor('#ffffff'));
    playText.on('pointerout', () => playText.setColor('#ffcc00'));
    playText.on('pointerdown', () => {
      this.scene.start('CharacterSelectScene');
    });
  }
}
