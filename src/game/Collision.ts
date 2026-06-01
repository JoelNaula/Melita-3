import type { FallingItemData } from "../types/gameTypes";

export function isCaught(
    item: FallingItemData,
    player: HTMLElement,
    playerX: number,
    gameArea: HTMLElement
): boolean {
    const playerTop = gameArea.clientHeight - player.offsetHeight - 16;
    const playerWidth = player.offsetWidth;
    const playerHeight = player.offsetHeight;

    const itemCenterX = item.x + item.element.offsetWidth / 2;
    const itemCenterY = item.y + item.element.offsetHeight / 2;
    const itemRadius =
        Math.min(item.element.offsetWidth, item.element.offsetHeight) * 0.22;

    const hitPoints = [
        { x: itemCenterX, y: itemCenterY },
        { x: itemCenterX - itemRadius, y: itemCenterY },
        { x: itemCenterX + itemRadius, y: itemCenterY },
        { x: itemCenterX, y: itemCenterY - itemRadius },
        { x: itemCenterX, y: itemCenterY + itemRadius },
    ];

    const headCaught = hitPoints.some((point) =>
        isInsideEllipse(
            point.x,
            point.y,
            playerX + playerWidth * 0.5,
            playerTop + playerHeight * 0.42,
            playerWidth * 0.2,
            playerHeight * 0.17
        )
    );

    const bodyCaught = hitPoints.some((point) =>
        isInsideEllipse(
            point.x,
            point.y,
            playerX + playerWidth * 0.5,
            playerTop + playerHeight * 0.7,
            playerWidth * 0.27,
            playerHeight * 0.2
        )
    );

    return headCaught || bodyCaught;
}

export function touchedGround(
    item: FallingItemData,
    gameArea: HTMLElement
): boolean {
    return item.y > gameArea.clientHeight;
}

function isInsideEllipse(
    pointX: number,
    pointY: number,
    centerX: number,
    centerY: number,
    radiusX: number,
    radiusY: number
): boolean {
    const normalizedX = (pointX - centerX) / radiusX;
    const normalizedY = (pointY - centerY) / radiusY;

    return normalizedX * normalizedX + normalizedY * normalizedY <= 1;
}
