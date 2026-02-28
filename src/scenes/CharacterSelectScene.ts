import Phaser from 'phaser';
import { CLASSES } from '../data/classes';

export class CharacterSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CharacterSelectScene' });
  }

  create(): void {
    const { width, height } = this.cameras.main;

    this.add
      .text(width / 2, 20, 'SELECT WRESTLER', {
        fontSize: '10px',
        color: '#ffffff',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    // MVP: Only High-Flyer available
    const highFlyer = CLASSES['high-flyer'];

    this.add
      .text(width / 2, height / 2 - 20, highFlyer.name, {
        fontSize: '12px',
        color: '#ffcc00',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2, highFlyer.passive, {
        fontSize: '6px',
        color: '#aaaaaa',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    const startText = this.add
      .text(width / 2, height / 2 + 30, 'START', {
        fontSize: '10px',
        color: '#00ff00',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    startText.on('pointerover', () => startText.setColor('#ffffff'));
    startText.on('pointerout', () => startText.setColor('#00ff00'));
    startText.on('pointerdown', () => {
      this.registry.set('selectedClass', highFlyer.id);
      this.scene.start('ArenaScene');
    });
  }
}
