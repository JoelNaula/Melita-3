import "./style.css";
import { AppTabs } from "./ui/AppTabs";
import { Game } from "./game/Game";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("No se encontró el contenedor #app");
}

app.innerHTML = `
  <main class="wrapper">
    <section class="title">
      <div class="title-kicker">💗🍓💗 Un juego hecho con amor 💗🍓💗</div>
      <h1>Lluvia de Frutitas</h1>
      <p>Atrapa frutitas, sube de nivel y no dejes caer ninguna corazoncito</p>
    </section>

    <nav class="view-tabs" aria-label="Vistas del juego">
      <button id="tabGame" class="view-tab is-active" aria-selected="true">🎀 Juego</button>
      <button id="tabShop" class="view-tab" aria-selected="false">💖 Tienda</button>
    </nav>

    <section id="gameView" class="panel-view is-active">
      <section class="game-shell">
        <div class="hud">
          <div class="pill">🍓 Puntaje: <strong id="score">0</strong></div>
          <div class="pill">✨ Nivel: <strong id="level">1</strong></div>
          <div class="pill">💗 Vidas: <strong id="lives">❤️❤️❤️</strong></div>
          <div class="pill">💰 Monedas: <strong id="hudCoins">0</strong></div>

          <div class="buttons">
            <button id="startBtn" class="btn-primary">💖 Iniciar</button>
            <button id="resetBtn" class="btn-secondary">🎀 Reiniciar</button>
          </div>
        </div>

        <div id="gameArea" class="game-container">
          <div id="banner" class="status-banner">
            <div id="bannerCard" class="status-card">
              <h2 id="bannerTitle">Listo para jugar</h2>
              <p id="bannerText">Atrapa todas las frutas que puedas.</p>
            </div>
          </div>

          <div id="player" class="player">🐰</div>
        </div>
      </section>

      <p id="message" class="message">
        💗 Mueve el mouse o tu dedito para atrapar frutitas bonitas.
      </p>
    </section>

    <section id="shopView" class="panel-view">
      <section class="rewards-shell">
        <div class="shop-head">
          <div>
            <h2>Tienda de Recompensas 💗</h2>
            <p>Canjea tus moneditas por premios tiernitos y especiales.</p>
          </div>
          <div class="shop-wallet">
            <div class="wallet-pill">💞 Bolsillo: <strong id="coins">0</strong></div>
            <div class="wallet-pill">🌸 Ganadas: <strong id="totalCoins">0</strong></div>
          </div>
        </div>

        <section id="redeemTicket" class="redeem-ticket" aria-live="polite">
          <div class="ticket-top">
            <span class="ticket-label">💌 Comprobante de canje</span>
            <span id="ticketDate" class="ticket-date"></span>
          </div>
          <div class="ticket-main">
            <span id="ticketIcon" class="ticket-icon">🎁</span>
            <div class="ticket-copy">
              <h3 id="ticketRewardName">Premio canjeado</h3>
              <p id="ticketRewardCost">0 monedas</p>
            </div>
          </div>
          <p class="ticket-note">
            Guardalo como recuerdo y <strong>tómale captura</strong> para reclamar tu premio.
          </p>
        </section>

        <div id="rewardsList" class="rewards-grid"></div>

        <div class="history-card">
          <h3>💗 Canjes recientes</h3>
          <ul id="redeemHistory" class="history-list"></ul>
        </div>
      </section>
    </section>
  </main>
`;

const tabs = new AppTabs();
tabs.init();

const game = new Game();
game.init();
