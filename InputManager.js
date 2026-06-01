export class InputManager {
    constructor(scene) {
        this.scene = scene;
        this.buffer = [];
        this.lastInputTime = 0;
        this.timeout = 500;

        scene.input.keyboard.on('keydown', (event) => {
            const key = event.key.toUpperCase();
            if (['I', 'J', 'K', 'L'].includes(key)) {
                this.buffer.push(key);
                this.lastInputTime = Date.now();
            }
        });
    }

    update() {
        if (Date.now() - this.lastInputTime > this.timeout) {
            this.buffer = [];
        }
    }

    consumeBuffer() {
        const combo = this.buffer.join('');
        this.buffer = [];
        return combo;
    }

    hasCombo(length = 2) {
        return this.buffer.length >= length;
    }
}
