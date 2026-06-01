export class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        this.sprite = scene.add.rectangle(x, y, 20, 20, 0xffffff);
        this.speed = 3;
        this.hp = 100;
        this.shieldActive = false;
        this.shieldTime = 0;
    }

    update(keys) {
        if (keys.left.isDown) this.sprite.x -= this.speed;
        if (keys.right.isDown) this.sprite.x += this.speed;
        if (keys.up.isDown) this.sprite.y -= this.speed;
        if (keys.down.isDown) this.sprite.y += this.speed;

        if (this.shieldActive) {
            this.shieldTime -= 1;
            if (this.shieldTime <= 0) {
                this.shieldActive = false;
            }
        }
    }

    takeDamage(amount) {
        if (this.shieldActive) return;
        this.hp -= amount;
    }

    activateShield() {
        this.shieldActive = true;
        this.shieldTime = 120;
    }
    takeDamage(amount) {
    if (this.shieldActive) return;

    this.hp -= amount;

    if (this.hp <= 0) {
        this.die();
    }
}

die() {
    this.scene.onPlayerDeath();
}
}
