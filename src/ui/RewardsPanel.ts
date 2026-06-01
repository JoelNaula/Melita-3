import { rewardsCatalog } from "../data/rewards";
import type { RedeemedReward, Reward, RewardProgress } from "../types/gameTypes";

export class RewardsPanel {
    private coinsElement: HTMLElement;
    private totalEarnedElement: HTMLElement;
    private rewardsElement: HTMLElement;
    private historyElement: HTMLElement;
    private ticketElement: HTMLElement;
    private ticketDateElement: HTMLElement;
    private ticketIconElement: HTMLElement;
    private ticketRewardNameElement: HTMLElement;
    private ticketRewardCostElement: HTMLElement;
    private onRedeem: ((reward: Reward) => void) | null = null;
    private ticketTimeout: number | null = null;

    constructor() {
        const coinsElement = document.querySelector<HTMLElement>("#coins");
        const totalEarnedElement = document.querySelector<HTMLElement>("#totalCoins");
        const rewardsElement = document.querySelector<HTMLElement>("#rewardsList");
        const historyElement = document.querySelector<HTMLElement>("#redeemHistory");
        const ticketElement = document.querySelector<HTMLElement>("#redeemTicket");
        const ticketDateElement = document.querySelector<HTMLElement>("#ticketDate");
        const ticketIconElement = document.querySelector<HTMLElement>("#ticketIcon");
        const ticketRewardNameElement = document.querySelector<HTMLElement>("#ticketRewardName");
        const ticketRewardCostElement = document.querySelector<HTMLElement>("#ticketRewardCost");

        if (
            !coinsElement ||
            !totalEarnedElement ||
            !rewardsElement ||
            !historyElement ||
            !ticketElement ||
            !ticketDateElement ||
            !ticketIconElement ||
            !ticketRewardNameElement ||
            !ticketRewardCostElement
        ) {
            throw new Error("No se encontraron elementos de la tienda");
        }

        this.coinsElement = coinsElement;
        this.totalEarnedElement = totalEarnedElement;
        this.rewardsElement = rewardsElement;
        this.historyElement = historyElement;
        this.ticketElement = ticketElement;
        this.ticketDateElement = ticketDateElement;
        this.ticketIconElement = ticketIconElement;
        this.ticketRewardNameElement = ticketRewardNameElement;
        this.ticketRewardCostElement = ticketRewardCostElement;
    }

    bindRedeem(handler: (reward: Reward) => void): void {
        this.onRedeem = handler;

        this.rewardsElement.addEventListener("click", (event) => {
            const target = event.target;

            if (!(target instanceof HTMLButtonElement)) {
                return;
            }

            const rewardId = target.dataset.rewardId;
            const reward = rewardsCatalog.find((item) => item.id === rewardId);

            if (!reward || !this.onRedeem) {
                return;
            }

            this.onRedeem(reward);
        });
    }

    render(progress: RewardProgress): void {
        this.coinsElement.textContent = String(progress.coins);
        this.totalEarnedElement.textContent = String(progress.totalEarned);

        this.rewardsElement.innerHTML = rewardsCatalog
            .map((reward) => {
                const canAfford = progress.coins >= reward.cost;
                const missingCoins = Math.max(0, reward.cost - progress.coins);

                return `
                    <article class="reward-card ${canAfford ? "can-afford" : "locked"}">
                      <div class="reward-badge">${canAfford ? "Disponible" : "Te faltan monedas"}</div>
                      <div class="reward-header">
                        <span class="reward-icon">${reward.icon}</span>
                        <div class="reward-copy">
                          <h3>${reward.name}</h3>
                          <p>${reward.description}</p>
                        </div>
                      </div>
                      <div class="reward-stats">
                        <span class="reward-cost">${reward.cost} monedas</span>
                        <span class="reward-note">
                          ${canAfford ? "Lo puedes canjear ahora" : `Te faltan ${missingCoins}`}
                        </span>
                      </div>
                      <div class="reward-footer">
                        <button
                          class="reward-button"
                          data-reward-id="${reward.id}"
                          ${canAfford ? "" : "disabled"}
                        >
                          ${canAfford ? "Canjear premio" : "Sigue juntando"}
                        </button>
                      </div>
                    </article>
                `;
            })
            .join("");

        const recentRewards = progress.redeemedRewards.slice(0, 5);

        if (recentRewards.length === 0) {
            this.historyElement.innerHTML = `
                <li class="history-empty">
                  Todavía no canjeaste premios. Junta monedas y date un gusto.
                </li>
            `;
            return;
        }

        this.historyElement.innerHTML = recentRewards
            .map(
                (reward) => `
                    <li class="history-item">
                      <div class="history-copy">
                        <span>${reward.rewardName}</span>
                        <small>${this.formatDate(reward.redeemedAt)}</small>
                      </div>
                      <strong>${reward.cost} monedas</strong>
                    </li>
                `
            )
            .join("");
    }

    showRedeemTicket(reward: Reward, redeemedReward: RedeemedReward): void {
        this.ticketIconElement.textContent = reward.icon;
        this.ticketRewardNameElement.textContent = reward.name;
        this.ticketRewardCostElement.textContent = `${reward.cost} monedas canjeadas`;
        this.ticketDateElement.textContent = this.formatDate(redeemedReward.redeemedAt);

        this.ticketElement.classList.add("show");

        if (this.ticketTimeout !== null) {
            window.clearTimeout(this.ticketTimeout);
        }

        this.ticketTimeout = window.setTimeout(() => {
            this.ticketElement.classList.remove("show");
        }, 7000);
    }

    private formatDate(timestamp: number): string {
        return new Intl.DateTimeFormat("es-EC", {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(timestamp);
    }
}
