export class Enemy {
    constructor(scene, x, y) {
        this.scene = scene;
        this.sprite = scene.add.rectangle(x, y, 20, 20, 0xff0000);
        this.speed = 1;
        this.hp = 30;
        this.knockback = { x: 0, y: 0 };
    }

    update(player) {
        this.knockback.x *= 0.9;
        this.knockback.y *= 0.9;

        let dx = player.x - this.sprite.x;
        let dy = player.y - this.sprite.y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0) {
            this.sprite.x += (dx / dist) * this.speed + this.knockback.x;
            this.sprite.y += (dy / dist) * this.speed + this.knockback.y;
        }

        // Damage player if close
        if (dist < 20) {
            this.scene.player.takeDamage(1);
        }
    }

    takeDamage(amount) {
        this.hp -= amount;
        if (this.hp <= 0) {
            this.sprite.destroy();
            this.dead = true;
        }
    }

    applyKnockback(forceX, forceY) {
        this.knockback.x += forceX;
        this.knockback.y += forceY;
    }
}

export class EnemyManager {
    constructor(scene) {
        this.scene = scene;
        this.enemies = [];
        this.spawnTimer = 0;
        this.spawnInterval = 2000; // ms
    }

    spawn(x, y) {
        this.enemies.push(new Enemy(this.scene, x, y));
    }

    spawnRandom() {
        const { width, height } = this.scene.scale;
        let x, y;
        const side = Phaser.Math.Between(0, 3);

        if (side === 0)      { x = Phaser.Math.Between(0, width); y = 0; }
        else if (side === 1) { x = Phaser.Math.Between(0, width); y = height; }
        else if (side === 2) { x = 0; y = Phaser.Math.Between(0, height); }
        else                 { x = width; y = Phaser.Math.Between(0, height); }

        this.enemies.push(new Enemy(this.scene, x, y));
    }

    update(player) {
        this.spawnTimer += this.scene.game.loop.delta;
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnRandom();
            this.spawnTimer = 0;
        }

        this.enemies.forEach(e => e.update(player));
        this.enemies = this.enemies.filter(e => !e.dead);
    }
}
