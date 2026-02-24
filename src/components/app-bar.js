class AppBar extends HTMLElement {
  connectedCallback() {
    const title = this.getAttribute('app-title') || 'Notes';

    this.innerHTML = `
      <header class="topbar">
        <div class="topbar-inner">
          <span class="logo">${title}</span>
          <nav class="tab-nav">
            <button class="tab-btn active" data-tab="active">Catatan Aktif</button>
            <button class="tab-btn" data-tab="archived">Catatan Arsip</button>
          </nav>
        </div>
      </header>
    `;

    this.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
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
