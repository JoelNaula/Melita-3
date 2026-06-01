export function randomBetween(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

export function randomItem<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}