import type { GameItem } from "../types/gameTypes";

export const gameItems: GameItem[] = [
    { icon: "🍎", points: 1, kind: "fruit" },
    { icon: "🍓", points: 1, kind: "fruit" },
    { icon: "🍒", points: 1, kind: "fruit" },
    { icon: "🍊", points: 1, kind: "fruit" },
    { icon: "🍍", points: 1, kind: "fruit" },
    { icon: "🍉", points: 1, kind: "fruit" },
    { icon: "🍇", points: 1, kind: "fruit" },
    { icon: "🥝", points: 1, kind: "fruit" },
];

export const bombItems: GameItem[] = [
    { icon: "💣", points: 0, kind: "bomb" },
    { icon: "🧨", points: 0, kind: "bomb" },
];

export const rottenItems: GameItem[] = [
    { icon: "🫒", points: 0, kind: "rotten" },
    { icon: "🥬", points: 0, kind: "rotten" },
    { icon: "🍏", points: 0, kind: "rotten" },
];
