import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { Enemy } from '../entities/Enemy';
import { CombatSystem } from '../systems/CombatSystem';
import { WaveSystem } from '../systems/WaveSystem';
import { UpgradeSystem } from '../systems/UpgradeSystem';
import { MOVES } from '../data/moves';
import type { UpgradeOption } from '../types/game';

export class ArenaScene extends Phaser.Scene {
  private player!: Player;
  private enemyGroup!: Phaser.Physics.Arcade.Group;
  private combatSystem!: CombatSystem;
  private waveSystem!: WaveSystem;
  private upgradeSystem!: UpgradeSystem;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private isPaused = false;
  private runEnded = false;

  // Run stats
  private kills = 0;
  private ringOuts = 0;
  private elapsed = 0;
  private xp = 0;
  private level = 1;

  // HUD elements
  private hpBarBg!: Phaser.GameObjects.Rectangle;
  private hpBarFill!: Phaser.GameObjects.Rectangle;
  private dmgText!: Phaser.GameObjects.Text;
  private xpBarBg!: Phaser.GameObjects.Rectangle;
  private xpBarFill!: Phaser.GameObjects.Rectangle;
  private waveText!: Phaser.GameObjects.Text;
  private cooldownIndicators: Phaser.GameObjects.Rectangle[] = [];
  private cooldownBgs: Phaser.GameObjects.Rectangle[] = [];
  private waveAnnouncement!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: 'ArenaScene' });
  }

  create(): void {
    const { width, height } = this.cameras.main;

    // Reset run state
    this.kills = 0;
    this.ringOuts = 0;
    this.elapsed = 0;
    this.xp = 0;
    this.level = 1;
    this.isPaused = false;
    this.runEnded = false;
    this.cooldownIndicators = [];
    this.cooldownBgs = [];

    // Arena boundary (visual placeholder)
    const ring = this.add.rectangle(width / 2, height / 2, 280, 160, 0x333333);
    ring.setStrokeStyle(2, 0xff4444);

    // Player
    this.player = new Player(this, width / 2, height / 2);

    // Enemy pool
    this.enemyGroup = this.physics.add.group({
      classType: Phaser.Physics.Arcade.Sprite,
      runChildUpdate: true,
    });

    // Systems
    this.combatSystem = new CombatSystem(this);
    this.waveSystem = new WaveSystem(this, this.enemyGroup);
    this.upgradeSystem = new UpgradeSystem();
    this.upgradeSystem.initRun(this.player.classData.startingMoveId);

    // Input
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();

      this.input.keyboard.on('keydown-ESC', () => {
        this.togglePause();
      });
    }

    // Collisions — keep overlap for body separation
    this.physics.add.overlap(
      this.player,
      this.enemyGroup,
      this.handlePlayerEnemyOverlap,
      undefined,
      this,
    );

    // Enemy attack event
    this.events.on('enemy-attack', (enemy: Enemy, player: Player) => {
      this.combatSystem.applyEnemyAttack(enemy, player);
      // Hit flash on player
      this.flashEntity(player);
      // Screen shake proportional to enemy knockback power
      const shakeIntensity = enemy.config.knockbackPower * 0.003;
      this.cameras.main.shake(100, shakeIntensity);
    });

    // Wave events
    this.events.on('wave-start', (waveNum: number) => {
      this.waveText.setText(`Wave ${waveNum}`);
      this.showWaveAnnouncement(waveNum);
    });

    this.events.on('boss-wave', (bossName: string) => {
      this.scene.pause();
      this.scene.launch('BossIntroScene', { bossName });
    });

    this.events.on('run-complete', () => {
      this.endRun(true);
    });

    // Level-up scene resume handler
    this.events.on('resume', (_sys: Phaser.Scenes.Systems, data?: { upgrade: UpgradeOption }) => {
      if (data?.upgrade) {
        this.applyUpgrade(data.upgrade);
      }
    });

    // Create HUD
    this.createHUD();

    // Start wave 1
    this.waveSystem.startWave(1);
  }

  update(_time: number, delta: number): void {
    if (this.isPaused || this.runEnded) return;

    this.elapsed += delta;

    // Player movement
    if (this.cursors) {
      this.player.handleMovement(this.cursors);
    }

    // Enemy AI
    const enemies = this.enemyGroup.getChildren() as Enemy[];
    for (const enemy of enemies) {
      if (enemy.active) {
        enemy.updateAI(this.player, delta);
      }
    }

    // Player auto-attack
    this.player.updateCooldowns(delta);
    const readyMove = this.player.getReadyMove();
    if (readyMove) {
      const moveData = MOVES[readyMove.moveId];
      if (moveData) {
        const target = this.player.findNearestEnemy(this.enemyGroup);
        if (target) {
          const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, target.x, target.y);
          if (dist <= moveData.range) {
            this.combatSystem.executePlayerMove(this.player, target, readyMove.moveId, readyMove.level);
            this.player.resetMoveCooldown(readyMove.moveId);
            this.flashEntity(target);
            // Screen shake for strong hits
            const kb = moveData.baseKnockback;
            if (kb > 50) {
              this.cameras.main.shake(80, kb * 0.0005);
            }
          }
        }
      }
    }

    // Ring-out and death checks for enemies
    for (const enemy of enemies) {
      if (!enemy.active) continue;

      if (this.combatSystem.checkRingOut(enemy)) {
        this.handleEnemyElimination(enemy, true);
      } else if (enemy.isDead()) {
        this.handleEnemyElimination(enemy, false);
      }
    }

    // Player ring-out / HP death
    if (this.combatSystem.checkRingOut(this.player)) {
      this.endRun(false);
      return;
    }
    if (this.player.currentHP <= 0) {
      this.endRun(false);
      return;
    }

    // Ring-out danger tint for player
    this.checkRingOutDanger(this.player);

    // Ring-out danger tint for enemies
    for (const enemy of enemies) {
      if (enemy.active) {
        this.checkRingOutDanger(enemy);
      }
    }

    // Systems update
    this.combatSystem.update(delta);
    this.waveSystem.update(delta);

    // Update HUD
    this.updateHUD();
  }

  private handleEnemyElimination(enemy: Enemy, wasRingOut: boolean): void {
    const xpReward = enemy.config.xpReward;

    if (wasRingOut) {
      this.ringOuts++;
    } else {
      this.kills++;
    }

    // XP
    this.xp += xpReward;
    this.checkLevelUp();

    // Death tween: scale down then deactivate
    this.tweens.add({
      targets: enemy,
      scaleX: 0,
      scaleY: 0,
      duration: 150,
      onComplete: () => {
        enemy.setScale(1);
        enemy.deactivate();
      },
    });

    // Immediately disable physics so it doesn't interact further
    const body = enemy.body as Phaser.Physics.Arcade.Body;
    body.enable = false;
  }

  private checkLevelUp(): void {
    const xpToNextLevel = this.getXPToNextLevel();
    if (this.xp >= xpToNextLevel) {
      this.xp -= xpToNextLevel;
      this.level++;

      // Generate upgrade options and launch level-up scene
      const options = this.upgradeSystem.generateOptions(this.player.playerMoves);
      if (options.length > 0) {
        this.scene.pause();
        this.scene.launch('LevelUpScene', { options });
      }
    }
  }

  private getXPToNextLevel(): number {
    return 50 + this.level * 25;
  }

  private applyUpgrade(option: UpgradeOption): void {
    this.upgradeSystem.applyUpgrade(option);

    switch (option.type) {
      case 'move-unlock':
        if (option.moveId) {
          const moveData = MOVES[option.moveId];
          if (moveData) {
            this.player.playerMoves.push({
              moveId: option.moveId,
              level: 1,
              cooldownRemaining: 0,
            });
          }
        }
        break;
      case 'move-upgrade':
        if (option.moveId) {
          const pm = this.player.playerMoves.find((m) => m.moveId === option.moveId);
          if (pm) {
            pm.level++;
          }
        }
        break;
      case 'stat-boost':
        if (option.statKey && option.statValue !== undefined) {
          switch (option.statKey) {
            case 'moveSpeed':
              this.player.classData = {
                ...this.player.classData,
                moveSpeed: Math.round(this.player.classData.moveSpeed * (1 + option.statValue)),
              };
              break;
            case 'knockbackPower':
              this.player.classData = {
                ...this.player.classData,
                knockbackPower: this.player.classData.knockbackPower * (1 + option.statValue),
              };
              break;
            case 'maxHP': {
              const hpGain = option.statValue;
              this.player.maxHP += hpGain;
              this.player.currentHP += hpGain;
              break;
            }
          }
        }
        break;
    }

    // Rebuild cooldown indicators since move count may have changed
    this.rebuildCooldownIndicators();
  }

  private endRun(victory: boolean): void {
    if (this.runEnded) return;
    this.runEnded = true;

    this.scene.start('ResultsScene', {
      victory,
      kills: this.kills,
      ringOuts: this.ringOuts,
      wavesCleared: this.waveSystem.getCurrentWave() - (victory ? 0 : 1),
      elapsed: this.elapsed,
    });
  }

  // --- HUD ---

  private createHUD(): void {
    const depth = 100;

    // HP bar
    this.hpBarBg = this.add.rectangle(4, 4, 50, 5, 0x222222).setOrigin(0).setScrollFactor(0).setDepth(depth);
    this.hpBarFill = this.add.rectangle(4, 4, 50, 5, 0x00ff00).setOrigin(0).setScrollFactor(0).setDepth(depth);

    // Damage % text
    this.dmgText = this.add.text(56, 2, '0%', {
      fontSize: '6px',
      color: '#ff8888',
      fontFamily: 'monospace',
    }).setScrollFactor(0).setDepth(depth);

    // XP bar (below HP bar)
    this.xpBarBg = this.add.rectangle(4, 11, 50, 3, 0x222222).setOrigin(0).setScrollFactor(0).setDepth(depth);
    this.xpBarFill = this.add.rectangle(4, 11, 0, 3, 0x4488ff).setOrigin(0).setScrollFactor(0).setDepth(depth);

    // Wave counter (top right)
    this.waveText = this.add.text(316, 2, 'Wave 1', {
      fontSize: '6px',
      color: '#ffffff',
      fontFamily: 'monospace',
    }).setOrigin(1, 0).setScrollFactor(0).setDepth(depth);

    // Wave announcement (center, hidden by default)
    this.waveAnnouncement = this.add.text(160, 90, '', {
      fontSize: '14px',
      color: '#ffcc00',
      fontFamily: 'monospace',
    }).setOrigin(0.5).setScrollFactor(0).setDepth(depth + 1).setAlpha(0);

    // Move cooldown indicators
    this.rebuildCooldownIndicators();
  }

  private rebuildCooldownIndicators(): void {
    // Clean up existing
    for (const ind of this.cooldownIndicators) ind.destroy();
    for (const bg of this.cooldownBgs) bg.destroy();
    this.cooldownIndicators = [];
    this.cooldownBgs = [];

    const depth = 100;
    const count = this.player.playerMoves.length;
    const size = 6;
    const gap = 2;
    const totalWidth = count * size + (count - 1) * gap;
    const startX = 160 - totalWidth / 2;
    const y = 174;

    for (let i = 0; i < count; i++) {
      const x = startX + i * (size + gap);
      const bg = this.add.rectangle(x, y, size, size, 0x444444).setOrigin(0).setScrollFactor(0).setDepth(depth);
      const fill = this.add.rectangle(x, y, size, size, 0xffffff).setOrigin(0).setScrollFactor(0).setDepth(depth + 1);
      this.cooldownBgs.push(bg);
      this.cooldownIndicators.push(fill);
    }
  }

  private updateHUD(): void {
    // HP bar
    const hpRatio = this.player.currentHP / this.player.maxHP;
    this.hpBarFill.width = 50 * Math.max(0, hpRatio);

    // HP bar color: green → yellow → red
    if (hpRatio > 0.5) {
      this.hpBarFill.setFillStyle(0x00ff00);
    } else if (hpRatio > 0.25) {
      this.hpBarFill.setFillStyle(0xffff00);
    } else {
      this.hpBarFill.setFillStyle(0xff0000);
    }

    // Damage %
    this.dmgText.setText(`${Math.floor(this.player.damagePercent)}%`);

    // XP bar
    const xpToNext = this.getXPToNextLevel();
    const xpRatio = this.xp / xpToNext;
    this.xpBarFill.width = 50 * Math.min(1, xpRatio);

    // Cooldown indicators
    for (let i = 0; i < this.player.playerMoves.length; i++) {
      const pm = this.player.playerMoves[i];
      const moveData = MOVES[pm.moveId];
      if (moveData && this.cooldownIndicators[i]) {
        const cdRatio = pm.cooldownRemaining / moveData.cooldown;
        if (cdRatio <= 0) {
          // Ready — full white
          this.cooldownIndicators[i].setFillStyle(0xffffff);
          this.cooldownIndicators[i].setAlpha(1);
        } else {
          // Cooling down — gray, partially filled
          this.cooldownIndicators[i].setFillStyle(0x888888);
          this.cooldownIndicators[i].setAlpha(0.5 + 0.5 * (1 - cdRatio));
        }
      }
    }
  }

  private showWaveAnnouncement(waveNum: number): void {
    this.waveAnnouncement.setText(`WAVE ${waveNum}`);
    this.waveAnnouncement.setAlpha(0).setScale(0.5);
    this.tweens.add({
      targets: this.waveAnnouncement,
      alpha: 1,
      scaleX: 1.2,
      scaleY: 1.2,
      duration: 400,
      ease: 'Back.easeOut',
      yoyo: true,
      hold: 600,
    });
  }

  // --- Visual feedback ---

  private flashEntity(entity: Phaser.GameObjects.Sprite): void {
    entity.setTintFill(0xffffff);
    this.time.delayedCall(100, () => {
      entity.clearTint();
    });
  }

  private checkRingOutDanger(entity: Phaser.GameObjects.Sprite): void {
    // Ring bounds: 20, 10, 280, 160 → edges at x=20, x=300, y=10, y=170
    const margin = 20;
    const nearEdge =
      entity.x < 20 + margin ||
      entity.x > 300 - margin ||
      entity.y < 10 + margin ||
      entity.y > 170 - margin;

    if (nearEdge && !entity.isTinted) {
      entity.setTint(0xff6666);
      this.time.delayedCall(200, () => {
        if (entity.active) entity.clearTint();
      });
    }
  }

  private handlePlayerEnemyOverlap: Phaser.Types.Physics.Arcade.ArcadePhysicsCallback = (
    _player,
    _enemy,
  ) => {
    // Contact damage handled via enemy-attack event from updateAI
    // This overlap is kept for potential body separation / push-back
  };

  private togglePause(): void {
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.physics.pause();
    } else {
      this.physics.resume();
    }
  }
}
