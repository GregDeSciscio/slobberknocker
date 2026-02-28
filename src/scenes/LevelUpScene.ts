import Phaser from 'phaser';
import type { UpgradeOption } from '../types/game';

export class LevelUpScene extends Phaser.Scene {
  private options: UpgradeOption[] = [];

  constructor() {
    super({ key: 'LevelUpScene' });
  }

  init(data: { options: UpgradeOption[] }): void {
    this.options = data.options;
  }

  create(): void {
    const { width, height } = this.cameras.main;

    // Semi-transparent background overlay
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000, 0.7);

    this.add
      .text(width / 2, 20, 'LEVEL UP!', {
        fontSize: '12px',
        color: '#ffcc00',
        fontFamily: 'monospace',
      })
      .setOrigin(0.5);

    // Display upgrade options
    this.options.forEach((option, i) => {
      const y = 50 + i * 35;

      const optionText = this.add
        .text(width / 2, y, option.name, {
          fontSize: '8px',
          color: '#ffffff',
          fontFamily: 'monospace',
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      this.add
        .text(width / 2, y + 12, option.description, {
          fontSize: '6px',
          color: '#aaaaaa',
          fontFamily: 'monospace',
        })
        .setOrigin(0.5);

      optionText.on('pointerover', () => optionText.setColor('#ffcc00'));
      optionText.on('pointerout', () => optionText.setColor('#ffffff'));
      optionText.on('pointerdown', () => {
        this.selectUpgrade(option);
      });
    });
  }

  private selectUpgrade(option: UpgradeOption): void {
    // Pass selection back to ArenaScene
    this.scene.resume('ArenaScene', { upgrade: option });
    this.scene.stop();
  }
}
