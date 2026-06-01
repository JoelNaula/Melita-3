import { gameItems } from "../data/items";
import type { FallingItemData } from "../types/gameTypes";
import { randomBetween, randomItem } from "../utils/random";

export class FallingItem {
    private gameArea: HTMLElement;

    constructor(gameArea: HTMLElement) {
        this.gameArea = gameArea;
    }

    create(baseSpeed: number): FallingItemData {
        const itemData = randomItem(gameItems);

        const element = document.createElement("div");
        element.className = "falling";
        element.textContent = itemData.icon;

        const x = randomBetween(0, this.gameArea.clientWidth - 40);
        const y = -40;
        const speed = baseSpeed + randomBetween(0, 1.4);

        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        this.gameArea.appendChild(element);

        return {
            element,
            x,
            y,
            speed,
            points: itemData.points,
        };
    }

    update(item: FallingItemData, delta: number): void {
        item.y += item.speed * delta;
        item.element.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
    }

    remove(item: FallingItemData): void {
        item.element.remove();
    }
}