export interface Position {
    x: number;
    y: number;
}

export interface Size {
    width: number;
    height: number;
}

export interface GameItem {
    icon: string;
    points: number;
    kind: "fruit" | "bomb" | "rotten";
}

export interface FallingItemData {
    element: HTMLDivElement;
    x: number;
    y: number;
    speed: number;
    points: number;
    kind: "fruit" | "bomb" | "rotten";
}

export interface Reward {
    id: string;
    name: string;
    cost: number;
    icon: string;
    description: string;
}

export interface RedeemedReward {
    rewardId: string;
    rewardName: string;
    cost: number;
    redeemedAt: number;
}

export interface RewardProgress {
    coins: number;
    totalEarned: number;
    redeemedRewards: RedeemedReward[];
}
