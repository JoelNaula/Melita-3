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
    const itemCenterY = item.y + item.element.offsetHeight * 0.58;
    const itemRadiusX = item.element.offsetWidth * 0.28;
    const itemRadiusY = item.element.offsetHeight * 0.28;

    const headCaught = isEllipseOverlap(
        itemCenterX,
        itemCenterY,
        itemRadiusX,
        itemRadiusY,
        playerX + playerWidth * 0.5,
        playerTop + playerHeight * 0.42,
        playerWidth * 0.21,
        playerHeight * 0.18
    );

    const bodyCaught = isEllipseOverlap(
        itemCenterX,
        itemCenterY,
        itemRadiusX,
        itemRadiusY,
        playerX + playerWidth * 0.5,
        playerTop + playerHeight * 0.72,
        playerWidth * 0.31,
        playerHeight * 0.22
    );

    return headCaught || bodyCaught;
}

export function touchedGround(
    item: FallingItemData,
    gameArea: HTMLElement
): boolean {
    return item.y > gameArea.clientHeight;
}

function isEllipseOverlap(
    firstCenterX: number,
    firstCenterY: number,
    firstRadiusX: number,
    firstRadiusY: number,
    secondCenterX: number,
    secondCenterY: number,
    secondRadiusX: number,
    secondRadiusY: number
): boolean {
    const normalizedX =
        (firstCenterX - secondCenterX) / (firstRadiusX + secondRadiusX);
    const normalizedY =
        (firstCenterY - secondCenterY) / (firstRadiusY + secondRadiusY);

    return normalizedX * normalizedX + normalizedY * normalizedY <= 1;
}
