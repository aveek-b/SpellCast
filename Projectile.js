export class Projectile {
    constructor(scene, x, y, direction, speed, damage) {
        this.scene = scene;
        this.sprite = scene.add.rectangle(x, y, 8, 8, 0xffff00);
        this.dir = direction;
        this.speed = speed;
        this.damage = damage;
        this.active = true;
    }

    update() {
        this.sprite.x += this.dir.x * this.speed;
        this.sprite.y += this.dir.y * this.speed;
    }

    destroy() {
        this.sprite.destroy();
        this.active = false;
    }
}
