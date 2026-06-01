export class SpellManager {
    constructor(scene, effectManager, player) {
        this.scene = scene;
        this.effects = effectManager;
        this.player = player;

        this.spellBook = {
            'I':  () => this.firebolt(),
            'II': () => this.fireblast(),
            'JI': () => this.knockbackPulse(),
            'K':  () => this.shield()
        };
    }

    cast(combo) {
        if (this.spellBook[combo]) {
            this.spellBook[combo]();
        }
    }

    firebolt() {
        this.effects.spawnProjectile(this.player.sprite.x, this.player.sprite.y, { x: 1, y: 0 }, 5, 10);
    }

    fireblast() {
        this.effects.spawnProjectile(this.player.sprite.x, this.player.sprite.y, { x: 1, y: 0 }, 3, 25);
    }

    knockbackPulse() {
        this.scene.enemyManager.enemies.forEach(enemy => {
            let dx = enemy.sprite.x - this.player.sprite.x;
            let dy = enemy.sprite.y - this.player.sprite.y;
            let dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 0) enemy.applyKnockback(dx / dist * 3, dy / dist * 3);
        });
    }

    shield() {
        this.player.activateShield();
    }
}
