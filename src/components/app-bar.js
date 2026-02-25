class AppBar extends HTMLElement {
  connectedCallback() {
    const appTitle = this.getAttribute('app-title') || 'Notes';

    this.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <span class="logo">${appTitle}</span>
          <nav class="tab-nav">
            <button class="tab-btn active" data-tab="active">Catatan Aktif</button>
            <button class="tab-btn" data-tab="archived">Catatan Arsip</button>
          </nav>
        </div>
      </header>
    `;

    const tabButtons = this.querySelectorAll('.tab-btn');

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        // reset semua tab, lalu set yg diklik jadi active
        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        this.dispatchEvent(
          new CustomEvent('tab-change', {
            bubbles: true,
            detail: { tab: btn.dataset.tab },
          })
        );
      });
    });
  }
}

customElements.define('app-bar', AppBar);
