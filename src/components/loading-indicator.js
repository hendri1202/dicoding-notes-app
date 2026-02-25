class LoadingIndicator extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <div class="loading-wrap">
        <div class="spinner"></div>
        <p class="loading-txt">Memuat data...</p>
      </div>
    `;
  }
}

customElements.define('loading-indicator', LoadingIndicator);
