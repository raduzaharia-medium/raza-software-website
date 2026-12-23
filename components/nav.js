// One header on every page: the company and its three apps. Everything else is reached from the pages themselves and the footer.
// Download goes straight to the App Store from an app's own pages, and to the page listing every app from anywhere else.
// Raza Videos joins the first group once it is on the App Store.
const APP_STORE = {
  "/photos/": "https://apps.apple.com/ro/app/raza-photos/id6766848491",
  "/music/": "https://apps.apple.com/ro/app/raza-songs/id6771887252",
};

class RazaNav extends HTMLElement {
  connectedCallback() {
    const app = Object.keys(APP_STORE).find((folder) => location.pathname.startsWith(folder));
    const download = app ? APP_STORE[app] : "/download.html";

    this.innerHTML = `<nav>
      <a href="/" class="nav-brand">
        <img src="/assets/icon_web.svg" alt="Raza Software icon" />
        <span>Raza Software</span>
      </a>
      <ul class="nav-links">
        <li><a href="/photos/index.html">Raza Photos</a></li>
        <li><a href="/music/index.html">Raza Songs</a></li>
        <li><a href="/videos/index.html">Raza Videos</a></li>
      </ul>
      <a href="${download}" class="btn btn-primary nav-download">Download</a>
    </nav>`;
  }
}

customElements.define("raza-nav", RazaNav);
