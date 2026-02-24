import { gsap } from 'gsap';
import {
  getNotes,
  getArchivedNotes,
  addNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
} from './api/notes-api.js';

let currentTab = 'active';

const board = document.getElementById('notesList');
const count = document.getElementById('noteCount');
const loader = document.getElementById('loader');

function showLoader() {
  loader.removeAttribute('hidden');
}

function hideLoader() {
  loader.setAttribute('hidden', '');
}

function showError(msg) {
  alert(`Terjadi kesalahan: ${msg}`);
}

function renderNotes(notes) {
  board.innerHTML = '';
  count.textContent = notes.length;

  if (notes.length === 0) {
    board.innerHTML = '<p class="empty">Belum ada catatan di sini.</p>';
    return;
  }

  const items = [];
  notes.forEach((n) => {
    const el = document.createElement('note-item');
    el.setAttribute('note-id', n.id);
    el.setAttribute('title', n.title);
    el.setAttribute('body', n.body);
    el.setAttribute('date', n.createdAt);
    el.setAttribute('archived', n.archived);
    board.appendChild(el);
    items.push(el);
  });

  // animasi kartu masuk dengan GSAP stagger
  gsap.from(items, {
    opacity: 0,
    y: 24,
    duration: 0.45,
    stagger: 0.07,
    ease: 'power2.out',
  });
}

async function loadNotes() {
  showLoader();
  try {
    const notes =
      currentTab === 'active' ? await getNotes() : await getArchivedNotes();
    renderNotes(notes);
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoader();
  }
}

document.addEventListener('tab-change', (e) => {
  currentTab = e.detail.tab;
  loadNotes();
});

document.addEventListener('note-add', async (e) => {
  const { title, body } = e.detail;
  showLoader();
  try {
    await addNote(title, body);
    await loadNotes();
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoader();
  }
});

document.addEventListener('note-delete', async (e) => {
  const { id } = e.detail;
  const el = board.querySelector(`[note-id="${id}"]`);

  // animasi kartu keluar sebelum dihapus
  if (el) {
    await gsap.to(el, {
      opacity: 0,
      scale: 0.88,
      duration: 0.28,
      ease: 'power2.in',
    });
  }

  showLoader();
  try {
    await deleteNote(id);
    await loadNotes();
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoader();
  }
});

document.addEventListener('note-archive', async (e) => {
  const { id } = e.detail;
  showLoader();
  try {
    await archiveNote(id);
    await loadNotes();
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoader();
  }
});

document.addEventListener('note-unarchive', async (e) => {
  const { id } = e.detail;
  showLoader();
  try {
    await unarchiveNote(id);
    await loadNotes();
  } catch (err) {
    showError(err.message);
  } finally {
    hideLoader();
  }
});

loadNotes();
