export class Banner {
    private banner: HTMLElement;
    private card: HTMLElement;
    private title: HTMLElement;
    private text: HTMLElement;

    constructor() {
        const banner = document.querySelector<HTMLElement>("#banner");
        const card = document.querySelector<HTMLElement>("#bannerCard");
        const title = document.querySelector<HTMLElement>("#bannerTitle");
        const text = document.querySelector<HTMLElement>("#bannerText");

        if (!banner || !card || !title || !text) {
            throw new Error("No se encontraron elementos del banner");
        }

        this.banner = banner;
        this.card = card;
        this.title = title;
        this.text = text;
    }

    show(type: "win" | "lose" | "info", title: string, text: string): void {
        this.card.className = `status-card ${type}`;
        this.title.textContent = title;
        this.text.textContent = text;
        this.banner.classList.add("show");
    }

    hide(): void {
        this.banner.classList.remove("show");
    }
}