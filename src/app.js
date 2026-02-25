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
const noteCount = document.getElementById('noteCount');
const loadingEl = document.getElementById('loader');

function showLoading() {
  loadingEl.removeAttribute('hidden');
}

function hideLoading() {
  loadingEl.setAttribute('hidden', '');
}

function renderNotes(notes) {
  board.innerHTML = '';
  noteCount.textContent = notes.length;

  if (notes.length === 0) {
    board.innerHTML = '<p class="empty">Belum ada catatan di sini.</p>';
    return;
  }

  const cards = [];

  notes.forEach(function (note) {
    const el = document.createElement('note-item');
    el.setAttribute('note-id', note.id);
    el.setAttribute('title', note.title);
    el.setAttribute('body', note.body);
    el.setAttribute('date', note.createdAt);
    el.setAttribute('archived', note.archived);
    board.appendChild(el);
    cards.push(el);
  });

  // animasi stagger biar lebih smooth
  gsap.from(cards, {
    opacity: 0,
    y: 24,
    duration: 0.45,
    stagger: 0.07,
    ease: 'power2.out',
  });
}

async function loadNotes() {
  showLoading();

  try {
    let notes;
    if (currentTab === 'active') {
      notes = await getNotes();
    } else {
      notes = await getArchivedNotes();
    }
    renderNotes(notes);
  } catch (error) {
    alert('Gagal memuat catatan: ' + error.message);
  } finally {
    hideLoading();
  }
}

// handle perpindahan tab
document.addEventListener('tab-change', function (e) {
  currentTab = e.detail.tab;
  loadNotes();
});

// handle tambah catatan baru
document.addEventListener('note-add', async function (e) {
  showLoading();
  try {
    await addNote(e.detail.title, e.detail.body);
    await loadNotes();
  } catch (error) {
    alert('Gagal menambah catatan: ' + error.message);
  } finally {
    hideLoading();
  }
});

// handle hapus catatan
document.addEventListener('note-delete', async function (e) {
  const noteId = e.detail.id;
  const targetCard = board.querySelector(`[note-id="${noteId}"]`);

  // animasi keluar dulu sebelum dihapus
  if (targetCard) {
    await gsap.to(targetCard, {
      opacity: 0,
      scale: 0.88,
      duration: 0.28,
      ease: 'power2.in',
    });
  }

  showLoading();
  try {
    await deleteNote(noteId);
    await loadNotes();
  } catch (error) {
    alert('Gagal menghapus catatan: ' + error.message);
  } finally {
    hideLoading();
  }
});

// handle arsipkan catatan
document.addEventListener('note-archive', async function (e) {
  showLoading();
  try {
    await archiveNote(e.detail.id);
    await loadNotes();
  } catch (err) {
    alert('Gagal mengarsipkan: ' + err.message);
  } finally {
    hideLoading();
  }
});

// handle batal arsip
document.addEventListener('note-unarchive', async function (e) {
  showLoading();
  try {
    await unarchiveNote(e.detail.id);
    await loadNotes();
  } catch (err) {
    alert('Gagal membatalkan arsip: ' + err.message);
  } finally {
    hideLoading();
  }
});

// muat catatan saat pertama kali buka
loadNotes();
