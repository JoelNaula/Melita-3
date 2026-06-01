import { clamp } from "../utils/clamp";

export class Player {
    private element: HTMLElement;
    private gameArea: HTMLElement;
    private x: number = 0;

    constructor(gameArea: HTMLElement) {
        const player = document.querySelector<HTMLElement>("#player");

        if (!player) {
            throw new Error("No se encontró el jugador");
        }

        this.element = player;
        this.gameArea = gameArea;
    }

    init(): void {
        this.center();
    }

    center(): void {
        const centerX = (this.gameArea.clientWidth - this.element.offsetWidth) / 2;
        this.setPosition(centerX);
    }

    moveTo(clientX: number): void {
        const rect = this.gameArea.getBoundingClientRect();
        const newX = clientX - rect.left - this.element.offsetWidth / 2;
        this.setPosition(newX);
    }

    setPosition(x: number): void {
        const maxX = this.gameArea.clientWidth - this.element.offsetWidth;
        this.x = clamp(x, 0, maxX);

        this.element.style.left = `${this.x}px`;
    }

    getX(): number {
        return this.x;
    }

    getElement(): HTMLElement {
        return this.element;
    }
}