class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form class="form" novalidate>
        <div class="field">
          <label for="f-title">Judul</label>
          <input type="text" id="f-title" class="inp" placeholder="Masukkan judul..." maxlength="50" autocomplete="off">
          <span class="hint" id="h-title"></span>
        </div>

        <div class="field">
          <label for="f-body">Isi Catatan</label>
          <textarea id="f-body" class="txt" placeholder="Tulis isi catatan..." rows="5" maxlength="500"></textarea>
          <span class="hint" id="h-body"></span>
        </div>

        <button type="submit" class="btn">Tambah Catatan</button>
      </form>
    `;

    const formEl = this.querySelector('form');
    const titleInput = this.querySelector('#f-title');
    const bodyInput = this.querySelector('#f-body');
    const titleHint = this.querySelector('#h-title');
    const bodyHint = this.querySelector('#h-body');

    // validasi realtime pas user ngetik judul
    titleInput.addEventListener('input', () => {
      if (titleInput.value.trim() === '') {
        titleHint.textContent = 'Judul tidak boleh kosong';
        titleInput.classList.add('invalid');
      } else {
        titleHint.textContent = '';
        titleInput.classList.remove('invalid');
      }
    });

    // validasi realtime pas user ngetik isi
    bodyInput.addEventListener('input', () => {
      if (bodyInput.value.trim() === '') {
        bodyHint.textContent = 'Isi catatan tidak boleh kosong';
        bodyInput.classList.add('invalid');
      } else {
        bodyHint.textContent = '';
        bodyInput.classList.remove('invalid');
      }
    });

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();

      const title = titleInput.value.trim();
      const body = bodyInput.value.trim();
      let isValid = true;

      if (!title) {
        titleHint.textContent = 'Judul tidak boleh kosong';
        titleInput.classList.add('invalid');
        isValid = false;
      }
      if (!body) {
        bodyHint.textContent = 'Isi catatan tidak boleh kosong';
        bodyInput.classList.add('invalid');
        isValid = false;
      }

      if (!isValid) return;

      this.dispatchEvent(
        new CustomEvent('note-add', {
          bubbles: true,
          detail: { title, body },
        })
      );

      // reset form setelah submit
      formEl.reset();
      titleHint.textContent = '';
      bodyHint.textContent = '';
      titleInput.classList.remove('invalid');
      bodyInput.classList.remove('invalid');
    });
  }
}

customElements.define('note-form', NoteForm);
