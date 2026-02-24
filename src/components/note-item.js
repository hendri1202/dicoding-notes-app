class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['note-id', 'title', 'body', 'date'];
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    this._render();
  }

  _render() {
    const id = this.getAttribute('note-id');
    const title = this.getAttribute('title') || '';
    const body = this.getAttribute('body') || '';
    const date = this.getAttribute('date') || '';

    const tanggal = new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    this.innerHTML = `
      <div class="card-top">
        <span class="tag">${tanggal}</span>
        <button class="del-btn" aria-label="Hapus">Hapus</button>
      </div>
      <h3 class="card-title">${title}</h3>
      <p class="card-body">${body}</p>
    `;

    this.querySelector('.del-btn').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('note-delete', {
        bubbles: true,
        detail: { id },
      }));
    });
  }
}

customElements.define('note-item', NoteItem);
