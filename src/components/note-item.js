class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['note-id', 'title', 'body', 'date', 'archived'];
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
    const isArchived = this.getAttribute('archived') === 'true';

    const tanggal = new Date(date).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    this.innerHTML = `
      <div class="card-top">
        <span class="tag">${tanggal}</span>
        <div class="card-actions">
          <button class="arch-btn" aria-label="${isArchived ? 'Batalkan Arsip' : 'Arsipkan'}">
            ${isArchived ? '↩ Aktifkan' : '📥 Arsip'}
          </button>
          <button class="del-btn" aria-label="Hapus">Hapus</button>
        </div>
      </div>
      <h3 class="card-title">${title}</h3>
      <p class="card-body">${body}</p>
    `;

    this.querySelector('.del-btn').addEventListener('click', () => {
      this.dispatchEvent(
        new CustomEvent('note-delete', {
          bubbles: true,
          detail: { id },
        })
      );
    });

    this.querySelector('.arch-btn').addEventListener('click', () => {
      const eventName = isArchived ? 'note-unarchive' : 'note-archive';
      this.dispatchEvent(
        new CustomEvent(eventName, {
          bubbles: true,
          detail: { id },
        })
      );
    });
  }
}

customElements.define('note-item', NoteItem);
