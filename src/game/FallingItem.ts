import { bombItems, gameItems, rottenItems } from "../data/items";
import { gameConfig } from "../config/gameConfig";
import type { FallingItemData } from "../types/gameTypes";
import { randomBetween, randomItem } from "../utils/random";

export class FallingItem {
    private gameArea: HTMLElement;

    constructor(gameArea: HTMLElement) {
        this.gameArea = gameArea;
    }

    create(baseSpeed: number, level: number): FallingItemData {
        const bombChance = Math.min(
            gameConfig.maxBombChance,
            gameConfig.bombChanceBase + (level - 1) * gameConfig.bombChancePerLevel
        );
        const rottenChance = Math.min(
            gameConfig.maxRottenChance,
            gameConfig.rottenChanceBase + (level - 1) * gameConfig.rottenChancePerLevel
        );
        const roll = Math.random();
        const pool =
            roll < bombChance
                ? bombItems
                : roll < bombChance + rottenChance
                  ? rottenItems
                  : gameItems;
        const itemData = randomItem(pool);

        const element = document.createElement("div");
        element.className = `falling ${getFallingItemClassName(itemData.kind)}`;
        element.textContent = itemData.icon;

        const x = randomBetween(0, this.gameArea.clientWidth - 40);
        const y = -40;
        const speedBonus = itemData.kind === "bomb" ? randomBetween(0.6, 1.8) : randomBetween(0, 1.4);
        const speed = baseSpeed + speedBonus;

        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;

        this.gameArea.appendChild(element);

        return {
            element,
            x,
            y,
            speed,
            points: itemData.points,
            kind: itemData.kind,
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

function getFallingItemClassName(kind: FallingItemData["kind"]): string {
    if (kind === "bomb") {
        return "falling-bomb";
    }

    if (kind === "rotten") {
        return "falling-rotten";
    }

    return "falling-fruit";
}
