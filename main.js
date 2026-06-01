import { Player } from './Player.js';
import { EffectManager } from './EffectManager.js';
import { EnemyManager } from './Enemy.js';
import { InputManager } from './InputManager.js';
import { SpellManager } from './SpellManager.js';

let gameState = "playing";

class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        this.keys = this.input.keyboard.addKeys({
            up: 'W',
            down: 'S',
            left: 'A',
            right: 'D'
        });

        this.player = new Player(this, 400, 300);
        this.enemyManager = new EnemyManager(this);
        this.inputManager = new InputManager(this);
        this.effectManager = new EffectManager(this);
        this.spellManager = new SpellManager(this, this.effectManager, this.player);

        this.enemyManager.spawn(100, 100);

        this.input.keyboard.on('keydown-R', () => {
            if (gameState === 'dead') {
                restartGame.call(this);
            }
        });
    }

    update() {
        if (gameState !== 'playing') return;

        this.player.update(this.keys);
        this.inputManager.update();

        if (this.inputManager.hasCombo(2)) {
            const combo = this.inputManager.consumeBuffer();
            this.spellManager.cast(combo);
        }

        this.enemyManager.update(this.player.sprite);
        this.effectManager.update(this.enemyManager.enemies);

        if (this.player.hp <= 0) {
            onPlayerDeath.call(this);
        }
    }
}

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    backgroundColor: '#222',
    scene: GameScene
};

new Phaser.Game(config);

function onPlayerDeath() {
    if (gameState !== 'playing') return;

    gameState = 'dead';

    this.player.sprite.setFillStyle(0xff0000);

    this.time.delayedCall(800, () => {
        restartGame.call(this);
    });
}

function restartGame() {
    gameState = 'playing';

    this.player.sprite.x = 400;
    this.player.sprite.y = 300;
    this.player.hp = 100;
    this.player.shieldActive = false;

    this.enemyManager.enemies.forEach(e => e.sprite.destroy());
    this.enemyManager.enemies = [];

    this.effectManager.projectiles.forEach(p => p.destroy());
    this.effectManager.projectiles = [];

    this.enemyManager.spawnInterval = 2000;
}
