export class Hud {
    private scoreElement: HTMLElement;
    private levelElement: HTMLElement;
    private livesElement: HTMLElement;
    private coinsElement: HTMLElement;
    private messageElement: HTMLElement;

    constructor() {
        const scoreElement = document.querySelector<HTMLElement>("#score");
        const levelElement = document.querySelector<HTMLElement>("#level");
        const livesElement = document.querySelector<HTMLElement>("#lives");
        const coinsElement = document.querySelector<HTMLElement>("#hudCoins");
        const messageElement = document.querySelector<HTMLElement>("#message");

        if (!scoreElement || !levelElement || !livesElement || !coinsElement || !messageElement) {
            throw new Error("No se encontraron elementos del HUD");
        }

        this.scoreElement = scoreElement;
        this.levelElement = levelElement;
        this.livesElement = livesElement;
        this.coinsElement = coinsElement;
        this.messageElement = messageElement;
    }

    updateScore(score: number): void {
        this.scoreElement.textContent = String(score);
    }

    updateLevel(level: number): void {
        this.levelElement.textContent = String(level);
    }

    updateLives(lives: number): void {
        this.livesElement.textContent = "❤️".repeat(Math.max(0, lives));
    }

    updateCoins(coins: number): void {
        this.coinsElement.textContent = String(coins);
    }

    updateMessage(message: string): void {
        this.messageElement.innerHTML = message;
    }
}
