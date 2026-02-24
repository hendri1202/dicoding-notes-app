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

    const form = this.querySelector('form');
    const inpTitle = this.querySelector('#f-title');
    const inpBody = this.querySelector('#f-body');
    const hTitle = this.querySelector('#h-title');
    const hBody = this.querySelector('#h-body');

    // validasi realtime saat user ngetik
    inpTitle.addEventListener('input', () => {
      if (!inpTitle.value.trim()) {
        hTitle.textContent = 'Judul tidak boleh kosong';
        inpTitle.classList.add('invalid');
      } else {
        hTitle.textContent = '';
        inpTitle.classList.remove('invalid');
      }
    });

    inpBody.addEventListener('input', () => {
      if (!inpBody.value.trim()) {
        hBody.textContent = 'Isi catatan tidak boleh kosong';
        inpBody.classList.add('invalid');
      } else {
        hBody.textContent = '';
        inpBody.classList.remove('invalid');
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const title = inpTitle.value.trim();
      const body = inpBody.value.trim();
      let valid = true;

      if (!title) {
        hTitle.textContent = 'Judul tidak boleh kosong';
        inpTitle.classList.add('invalid');
        valid = false;
      }

      if (!body) {
        hBody.textContent = 'Isi catatan tidak boleh kosong';
        inpBody.classList.add('invalid');
        valid = false;
      }

      if (!valid) return;

      const note = {
        id: `notes-${Date.now()}`,
        title,
        body,
        createdAt: new Date().toISOString(),
        archived: false,
      };

      this.dispatchEvent(new CustomEvent('note-add', {
        bubbles: true,
        detail: { note },
      }));

      form.reset();
      hTitle.textContent = '';
      hBody.textContent = '';
      inpTitle.classList.remove('invalid');
      inpBody.classList.remove('invalid');
    });
  }
}

customElements.define('note-form', NoteForm);
