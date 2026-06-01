import { gameConfig } from "../config/gameConfig";
import { RewardStore } from "../storage/RewardStore";
import type { FallingItemData } from "../types/gameTypes";
import { Banner } from "../ui/Banner";
import { Hud } from "../ui/Hud";
import { RewardsPanel } from "../ui/RewardsPanel";
import { FallingItem } from "./FallingItem";
import { GameLoop } from "./GameLoop";
import { isCaught, touchedGround } from "./Collision";
import { Player } from "./Player";

export class Game {
    private gameArea: HTMLElement;
    private startButton: HTMLButtonElement;
    private resetButton: HTMLButtonElement;

    private hud: Hud;
    private banner: Banner;
    private rewardsPanel: RewardsPanel;
    private player: Player;
    private fallingItem: FallingItem;
    private loop: GameLoop;
    private rewardStore: RewardStore;

    private score: number = gameConfig.initialScore;
    private lives: number = gameConfig.initialLives;
    private level: number = gameConfig.initialLevel;
    private baseSpeed: number = gameConfig.initialSpeed;
    private spawnDelay: number = gameConfig.initialSpawnDelay;

    private isRunning: boolean = false;
    private spawnInterval: number | null = null;
    private activeItems: FallingItemData[] = [];

    constructor() {
        const gameArea = document.querySelector<HTMLElement>("#gameArea");
        const startButton = document.querySelector<HTMLButtonElement>("#startBtn");
        const resetButton = document.querySelector<HTMLButtonElement>("#resetBtn");

        if (!gameArea || !startButton || !resetButton) {
            throw new Error("No se encontraron elementos principales del juego");
        }

        this.gameArea = gameArea;
        this.startButton = startButton;
        this.resetButton = resetButton;

        this.hud = new Hud();
        this.banner = new Banner();
        this.rewardsPanel = new RewardsPanel();
        this.player = new Player(this.gameArea);
        this.fallingItem = new FallingItem(this.gameArea);
        this.loop = new GameLoop();
        this.rewardStore = new RewardStore();
    }

    init(): void {
        this.player.init();
        this.addEvents();
        this.syncRewardUi();
        this.reset();
    }

    private addEvents(): void {
        this.startButton.addEventListener("click", () => this.start());
        this.resetButton.addEventListener("click", () => this.reset());

        this.gameArea.addEventListener("mousemove", (event) => {
            this.player.moveTo(event.clientX);
        });

        this.gameArea.addEventListener(
            "touchmove",
            (event) => {
                if (event.touches[0]) {
                    event.preventDefault();
                    this.player.moveTo(event.touches[0].clientX);
                }
            },
            { passive: false }
        );

        window.addEventListener("resize", () => {
            this.player.center();
        });

        this.rewardsPanel.bindRedeem((reward) => {
            const progress = this.rewardStore.redeemReward(reward);

            if (!progress) {
                this.hud.updateMessage(
                    `Te faltan monedas para canjear <strong>${reward.name}</strong>.`
                );
                return;
            }

            this.syncRewardUi();
            const redeemedReward = progress.redeemedRewards[0];

            if (redeemedReward) {
                this.rewardsPanel.showRedeemTicket(reward, redeemedReward);
            }

            this.banner.show(
                "info",
                "Canje realizado",
                `${reward.icon} ${reward.name} fue agregado a tus premios.`
            );
            this.hud.updateMessage(
                `Canjeaste <strong>${reward.name}</strong> por <strong>${reward.cost} monedas</strong>.`
            );
        });
    }

    start(): void {
        this.stop();
        this.clearItems();

        this.score = gameConfig.initialScore;
        this.lives = gameConfig.initialLives;
        this.level = gameConfig.initialLevel;
        this.baseSpeed = gameConfig.initialSpeed;
        this.spawnDelay = gameConfig.initialSpawnDelay;
        this.isRunning = true;

        this.hud.updateScore(this.score);
        this.hud.updateLevel(this.level);
        this.hud.updateLives(this.lives);
        this.syncRewardUi();
        this.hud.updateMessage(
            "sobrevives lo más posible mi vida"
        );

        this.banner.hide();

        this.spawnInterval = window.setInterval(() => {
            this.spawnItem();
        }, this.spawnDelay);

        this.loop.start((delta) => this.update(delta));
    }

    reset(): void {
        this.stop();
        this.clearItems();

        this.score = gameConfig.initialScore;
        this.lives = gameConfig.initialLives;
        this.level = gameConfig.initialLevel;
        this.baseSpeed = gameConfig.initialSpeed;
        this.spawnDelay = gameConfig.initialSpawnDelay;

        this.hud.updateScore(this.score);
        this.hud.updateLevel(this.level);
        this.hud.updateLives(this.lives);
        this.syncRewardUi();
        this.hud.updateMessage(
            "Mueve el mouse o tu dedito para ayudar a la conejita."
        );

        this.banner.show(
            "info",
            "Lista para jugar mi melita",
            "atrapa muchas frutitas, junta monedas y canjea premios bomnitos."
        );

        this.player.center();
    }

    private stop(): void {
        this.isRunning = false;

        if (this.spawnInterval !== null) {
            clearInterval(this.spawnInterval);
        }

        this.spawnInterval = null;
        this.loop.stop();
    }

    private spawnItem(): void {
        if (!this.isRunning) return;

        const item = this.fallingItem.create(this.baseSpeed, this.level);
        this.activeItems.push(item);
    }

    private update(delta: number): void {
        if (!this.isRunning) return;

        this.activeItems = this.activeItems.filter((item) => {
            this.fallingItem.update(item, delta);

            const caught = isCaught(
                item,
                this.player.getElement(),
                this.player.getX(),
                this.gameArea
            );

            if (caught) {
                this.handleCaughtItem(item);
                return false;
            }

            if (touchedGround(item, this.gameArea)) {
                this.handleGroundItem(item);
                return false;
            }

            return true;
        });
    }

    private handleCaughtItem(item: FallingItemData): void {
        if (item.kind === "bomb") {
            this.hitBomb(item);
            return;
        }

        if (item.kind === "rotten") {
            this.catchRottenItem(item);
            return;
        }

        this.catchItem(item);
    }

    private handleGroundItem(item: FallingItemData): void {
        if (item.kind === "bomb") {
            this.fallingItem.remove(item);
            this.hud.updateMessage("Esquivaste una bombita. Sigue asi mi amor.");
            return;
        }

        if (item.kind === "rotten") {
            this.fallingItem.remove(item);
            this.hud.updateMessage("Una frutita dañada cayó solita. Que bueno.");
            return;
        }

        this.missItem(item);
    }

    private catchItem(item: FallingItemData): void {
        this.score += item.points;
        this.level = this.calculateLevel();
        this.baseSpeed = this.calculateSpeedForLevel(this.level);
        const progress = this.rewardStore.addCoins(item.points);

        this.hud.updateScore(this.score);
        this.hud.updateLevel(this.level);
        this.hud.updateCoins(progress.coins);
        this.rewardsPanel.render(progress);

        this.fallingItem.remove(item);
        this.updateDifficulty();
    }

    private catchRottenItem(item: FallingItemData): void {
        this.fallingItem.remove(item);

        const progress = this.rewardStore.removeCoins(gameConfig.rottenCoinPenalty);
        this.hud.updateCoins(progress.coins);
        this.rewardsPanel.render(progress);
        this.hud.updateMessage(
            `Atrapaste una frutita dañada. Perdiste <strong>${gameConfig.rottenCoinPenalty}</strong> monedas.`
        );
    }

    private hitBomb(item: FallingItemData): void {
        this.fallingItem.remove(item);
        this.lives -= 1;
        const progress = this.rewardStore.removeCoins(gameConfig.bombCoinPenalty);

        this.hud.updateLives(this.lives);
        this.hud.updateCoins(progress.coins);
        this.rewardsPanel.render(progress);

        if (this.lives <= 0) {
            this.lose();
            return;
        }

        this.hud.updateMessage(
            `Te golpeo una bombita. Perdiste <strong>1 vida</strong> y <strong>${gameConfig.bombCoinPenalty} monedas</strong>.`
        );
    }

    private updateDifficulty(): void {
        const newDelay = this.calculateSpawnDelayForLevel(this.level);

        if (newDelay === this.spawnDelay) return;

        this.spawnDelay = newDelay;

        if (this.spawnInterval !== null) {
            clearInterval(this.spawnInterval);
        }

        this.spawnInterval = window.setInterval(() => {
            this.spawnItem();
        }, this.spawnDelay);
    }

    private missItem(item: FallingItemData): void {
        this.fallingItem.remove(item);
        this.lives -= 1;
        this.hud.updateLives(this.lives);

        if (this.lives <= 0) {
            this.lose();
            return;
        }

        this.hud.updateMessage(
            `Se cayó una fruta. Te quedan <strong>${this.lives}</strong> vidas.`
        );
    }

    private calculateLevel(): number {
        return 1 + Math.floor(this.score / gameConfig.pointsPerLevel);
    }

    private calculateSpeedForLevel(level: number): number {
        return gameConfig.initialSpeed + (level - 1) * gameConfig.speedIncreasePerLevel;
    }

    private calculateSpawnDelayForLevel(level: number): number {
        return Math.max(
            gameConfig.minSpawnDelay,
            gameConfig.initialSpawnDelay -
            (level - 1) * gameConfig.spawnDelayDecreasePerLevel
        );
    }

    private lose(): void {
        this.stop();

        this.banner.show(
            "lose",
            "Perdiste",
            "Perdiste tus 3 vidas. Inténtalo otra vez."
        );

        this.hud.updateMessage(
            `Perdiste con <strong>${this.score} puntos</strong>.`
        );
    }

    private syncRewardUi(): void {
        const progress = this.rewardStore.getProgress();
        this.hud.updateCoins(progress.coins);
        this.rewardsPanel.render(progress);
    }

    private clearItems(): void {
        this.activeItems.forEach((item) => this.fallingItem.remove(item));
        this.activeItems = [];
    }
}
