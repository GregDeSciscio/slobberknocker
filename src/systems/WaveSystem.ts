import Phaser from 'phaser';
import { WAVES } from '../data/waves';
import { ENEMIES } from '../data/enemies';
import { Enemy } from '../entities/Enemy';

export class WaveSystem {
  private scene: Phaser.Scene;
  private enemyGroup: Phaser.Physics.Arcade.Group;
  private currentWave = 0;
  private spawnQueue: { type: string; delay: number }[] = [];
  private spawnTimer = 0;
  private waveActive = false;

  constructor(scene: Phaser.Scene, enemyGroup: Phaser.Physics.Arcade.Group) {
    this.scene = scene;
    this.enemyGroup = enemyGroup;
  }

  startWave(waveNum: number): void {
    this.currentWave = waveNum;
    const waveConfig = WAVES[waveNum - 1];
    if (!waveConfig) return;

    // Emit boss-wave event before spawning (ArenaScene launches BossIntroScene)
    if (waveConfig.isBossWave) {
      const bossSpawn = waveConfig.enemySpawns[0];
      const bossConfig = ENEMIES[bossSpawn.type];
      if (bossConfig) {
        this.scene.events.emit('boss-wave', bossConfig.name);
      }
    }

    this.scene.events.emit('wave-start', waveNum);

    this.waveActive = true;
    this.spawnQueue = [];
    this.spawnTimer = 0;

    // Build spawn queue
    let delay = 500; // initial delay before first spawn
    for (const spawn of waveConfig.enemySpawns) {
      for (let i = 0; i < spawn.count; i++) {
        this.spawnQueue.push({ type: spawn.type, delay });
        delay += waveConfig.spawnDelay;
      }
    }
  }

  update(delta: number): void {
    if (!this.waveActive) return;

    this.spawnTimer += delta;

    // Process spawn queue
    while (this.spawnQueue.length > 0 && this.spawnTimer >= this.spawnQueue[0].delay) {
      const next = this.spawnQueue.shift()!;
      this.spawnEnemy(next.type);
    }

    // Check if wave is complete (all spawned + all dead/ringed out)
    if (this.spawnQueue.length === 0 && this.getActiveEnemyCount() === 0) {
      this.onWaveComplete();
    }
  }

  private spawnEnemy(type: string): void {
    const config = ENEMIES[type];
    if (!config) return;

    // Spawn at a random edge of the arena
    const { width, height } = this.scene.cameras.main;
    const side = Phaser.Math.Between(0, 3);
    let x: number, y: number;

    switch (side) {
      case 0: x = Phaser.Math.Between(20, width - 20); y = 5; break;  // top
      case 1: x = width - 5; y = Phaser.Math.Between(10, height - 10); break;  // right
      case 2: x = Phaser.Math.Between(20, width - 20); y = height - 5; break;  // bottom
      default: x = 5; y = Phaser.Math.Between(10, height - 10); break;  // left
    }

    // Try to reuse a deactivated enemy from the pool
    const pooled = this.enemyGroup.getFirstDead(false) as Enemy | null;
    if (pooled) {
      pooled.activate(config, x, y);
    } else {
      const enemy = new Enemy(this.scene, x, y);
      enemy.activate(config, x, y);
      this.enemyGroup.add(enemy);
    }
  }

  private getActiveEnemyCount(): number {
    return this.enemyGroup.getChildren().filter((e) => (e as Enemy).active).length;
  }

  private onWaveComplete(): void {
    this.waveActive = false;

    // Check if boss wave just ended
    const waveConfig = WAVES[this.currentWave - 1];
    if (waveConfig?.isBossWave) {
      // Victory!
      this.scene.events.emit('run-complete', true);
      return;
    }

    // Start next wave after a short delay
    this.scene.time.delayedCall(2000, () => {
      this.startWave(this.currentWave + 1);
    });
  }

  getCurrentWave(): number {
    return this.currentWave;
  }

  isWaveActive(): boolean {
    return this.waveActive;
  }
}
