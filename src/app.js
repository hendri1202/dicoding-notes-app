let notes = [...notesData];

function render() {
  const board = document.getElementById('notesList');
  const count = document.getElementById('noteCount');

  board.innerHTML = '';
  count.textContent = notes.length;

  if (notes.length === 0) {
    board.innerHTML = '<p class="empty">Belum ada catatan. Buat catatan pertamamu!</p>';
    return;
  }

  notes.forEach((n) => {
    const el = document.createElement('note-item');
    el.setAttribute('note-id', n.id);
    el.setAttribute('title', n.title);
    el.setAttribute('body', n.body);
    el.setAttribute('date', n.createdAt);
    board.appendChild(el);
  });
}

document.addEventListener('note-add', (e) => {
  notes.unshift(e.detail.note);
  render();
});

document.addEventListener('note-delete', (e) => {
  notes = notes.filter((n) => n.id !== e.detail.id);
  render();
});

render();
