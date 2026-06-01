import type { RedeemedReward, Reward, RewardProgress } from "../types/gameTypes";

const STORAGE_KEY = "lluvia-frutitas-rewards-v1";

const defaultProgress: RewardProgress = {
    coins: 0,
    totalEarned: 0,
    redeemedRewards: [],
};

export class RewardStore {
    private progress: RewardProgress;

    constructor() {
        this.progress = this.load();
    }

    getProgress(): RewardProgress {
        return {
            ...this.progress,
            redeemedRewards: [...this.progress.redeemedRewards],
        };
    }

    addCoins(amount: number): RewardProgress {
        if (amount <= 0) {
            return this.getProgress();
        }

        this.progress.coins += amount;
        this.progress.totalEarned += amount;
        this.save();

        return this.getProgress();
    }

    removeCoins(amount: number): RewardProgress {
        if (amount <= 0) {
            return this.getProgress();
        }

        this.progress.coins = Math.max(0, this.progress.coins - amount);
        this.save();

        return this.getProgress();
    }

    redeemReward(reward: Reward): RewardProgress | null {
        if (this.progress.coins < reward.cost) {
            return null;
        }

        const redeemedReward: RedeemedReward = {
            rewardId: reward.id,
            rewardName: reward.name,
            cost: reward.cost,
            redeemedAt: Date.now(),
        };

        this.progress.coins -= reward.cost;
        this.progress.redeemedRewards.unshift(redeemedReward);
        this.save();

        return this.getProgress();
    }

    private load(): RewardProgress {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);

            if (!raw) {
                return { ...defaultProgress };
            }

            const parsed = JSON.parse(raw) as Partial<RewardProgress>;

            return {
                coins: Number(parsed.coins) || 0,
                totalEarned: Number(parsed.totalEarned) || 0,
                redeemedRewards: Array.isArray(parsed.redeemedRewards)
                    ? parsed.redeemedRewards.filter(
                          (reward): reward is RedeemedReward =>
                              typeof reward?.rewardId === "string" &&
                              typeof reward?.rewardName === "string" &&
                              typeof reward?.cost === "number" &&
                              typeof reward?.redeemedAt === "number"
                      )
                    : [],
            };
        } catch {
            return { ...defaultProgress };
        }
    }

    private save(): void {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.progress));
    }
}
