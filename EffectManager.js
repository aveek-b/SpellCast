import { Projectile } from './Projectile.js';

export class EffectManager {
    constructor(scene) {
        this.scene = scene;
        this.projectiles = [];
    }

    spawnProjectile(x, y, direction, speed, damage) {
        const p = new Projectile(this.scene, x, y, direction, speed, damage);
        this.projectiles.push(p);
    }

    update(enemies) {
        this.projectiles.forEach(p => {
            if (!p.active) return;
            p.update();
            enemies.forEach(enemy => {
                if (this.isColliding(p.sprite, enemy.sprite)) {
                    enemy.takeDamage(p.damage);
                    p.destroy();
                }
            });
        });
        this.projectiles = this.projectiles.filter(p => p.active);
    }

    isColliding(a, b) {
        let dx = a.x - b.x;
        let dy = a.y - b.y;
        return Math.sqrt(dx * dx + dy * dy) < 15;
    }
}
