export class GameLoop {
    private animationId: number | null = null;
    private lastTime: number = 0;

    start(callback: (delta: number) => void): void {
        const loop = (time: number) => {
            if (!this.lastTime) {
                this.lastTime = time;
            }

            const delta = Math.min((time - this.lastTime) / 16.67, 2.5);
            this.lastTime = time;

            callback(delta);

            this.animationId = requestAnimationFrame(loop);
        };

        this.animationId = requestAnimationFrame(loop);
    }

    stop(): void {
        if (this.animationId !== null) {
            cancelAnimationFrame(this.animationId);
        }

        this.animationId = null;
        this.lastTime = 0;
    }
}