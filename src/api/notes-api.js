const BASE_URL = 'https://notes-api.dicoding.dev/v2';

async function getNotes() {
  const resp = await fetch(`${BASE_URL}/notes`);
  const json = await resp.json();

  if (json.status !== 'success') {
    throw new Error(json.message);
  }

  return json.data;
}

async function getArchivedNotes() {
  const resp = await fetch(`${BASE_URL}/notes/archived`);
  const json = await resp.json();

  if (json.status !== 'success') {
    throw new Error(json.message);
  }

  return json.data;
}

async function addNote(title, body) {
  const resp = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  const json = await resp.json();
  if (json.status !== 'success') throw new Error(json.message);

  return json.data;
}

async function deleteNote(noteId) {
  const resp = await fetch(`${BASE_URL}/notes/${noteId}`, {
    method: 'DELETE',
  });
  const json = await resp.json();

  if (json.status !== 'success') {
    throw new Error(json.message || 'Gagal menghapus catatan');
  }
}

async function archiveNote(noteId) {
  const resp = await fetch(`${BASE_URL}/notes/${noteId}/archive`, {
    method: 'POST',
  });
  const json = await resp.json();
  if (json.status !== 'success') throw new Error(json.message);
}

async function unarchiveNote(noteId) {
  const resp = await fetch(`${BASE_URL}/notes/${noteId}/unarchive`, {
    method: 'POST',
  });
  const json = await resp.json();
  if (json.status !== 'success') throw new Error(json.message);
}

export {
  getNotes,
  getArchivedNotes,
  addNote,
  deleteNote,
  archiveNote,
  unarchiveNote,
};
