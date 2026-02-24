class AppBar extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute('app-title') || 'Notes';

    this.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <span class="logo">${title}</span>
        </div>
      </header>
    `;
  }
}

customElements.define('app-bar', AppBar);
