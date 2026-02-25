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
    const noteId = this.getAttribute('note-id');
    const title = this.getAttribute('title') || '';
    const body = this.getAttribute('body') || '';
    const rawDate = this.getAttribute('date') || '';
    const isArchived = this.getAttribute('archived') === 'true';

    // format tanggal ke bahasa indonesia
    const formattedDate = new Date(rawDate).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const archBtnText = isArchived ? '↩ Aktifkan' : '📥 Arsip';
    const archBtnLabel = isArchived ? 'Batalkan Arsip' : 'Arsipkan';

    this.innerHTML = `
      <div class="card-top">
        <span class="tag">${formattedDate}</span>
        <div class="card-actions">
          <button class="arch-btn" aria-label="${archBtnLabel}">${archBtnText}</button>
          <button class="del-btn" aria-label="Hapus">Hapus</button>
        </div>
      </div>
      <h3 class="card-title">${title}</h3>
      <p class="card-body">${body}</p>
    `;

    // tombol hapus
    this.querySelector('.del-btn').addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('note-delete', {
        bubbles: true,
        detail: { id: noteId },
      }));
    });

    // tombol arsip / batal arsip
    this.querySelector('.arch-btn').addEventListener('click', () => {
      const evt = isArchived ? 'note-unarchive' : 'note-archive';
      this.dispatchEvent(new CustomEvent(evt, {
        bubbles: true,
        detail: { id: noteId },
      }));
    });
  }
}

customElements.define('note-item', NoteItem);
