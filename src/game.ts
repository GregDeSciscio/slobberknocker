import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { MenuScene } from './scenes/MenuScene';
import { CharacterSelectScene } from './scenes/CharacterSelectScene';
import { ArenaScene } from './scenes/ArenaScene';
import { LevelUpScene } from './scenes/LevelUpScene';
import { BossIntroScene } from './scenes/BossIntroScene';
import { ResultsScene } from './scenes/ResultsScene';

export const GameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 320,
  height: 180,
  pixelArt: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false,
    },
  },
  render: {
    pixelArt: true,
    antialias: false,
  },
  scene: [
    BootScene,
    MenuScene,
    CharacterSelectScene,
    ArenaScene,
    LevelUpScene,
    BossIntroScene,
    ResultsScene,
  ],
};
