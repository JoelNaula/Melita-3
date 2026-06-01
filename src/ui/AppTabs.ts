export class AppTabs {
    private gameTab: HTMLButtonElement;
    private shopTab: HTMLButtonElement;
    private gameView: HTMLElement;
    private shopView: HTMLElement;

    constructor() {
        const gameTab = document.querySelector<HTMLButtonElement>("#tabGame");
        const shopTab = document.querySelector<HTMLButtonElement>("#tabShop");
        const gameView = document.querySelector<HTMLElement>("#gameView");
        const shopView = document.querySelector<HTMLElement>("#shopView");

        if (!gameTab || !shopTab || !gameView || !shopView) {
            throw new Error("No se encontraron los elementos de navegacion");
        }

        this.gameTab = gameTab;
        this.shopTab = shopTab;
        this.gameView = gameView;
        this.shopView = shopView;
    }

    init(): void {
        this.gameTab.addEventListener("click", () => this.show("game"));
        this.shopTab.addEventListener("click", () => this.show("shop"));
        this.show("game");
    }

    private show(view: "game" | "shop"): void {
        const showGame = view === "game";

        this.gameTab.classList.toggle("is-active", showGame);
        this.shopTab.classList.toggle("is-active", !showGame);
        this.gameTab.setAttribute("aria-selected", String(showGame));
        this.shopTab.setAttribute("aria-selected", String(!showGame));

        this.gameView.classList.toggle("is-active", showGame);
        this.shopView.classList.toggle("is-active", !showGame);
    }
}
