// GET ELEMENTS
const addBtn = document.getElementById('addBtn');
const deleteBtn = document.getElementById('deleteBtn');
const main = document.getElementById('main');
const noteInput = document.getElementById('noteInput');

// ADD NOTE FUNCTION
addBtn.addEventListener('click', function() {
  const text = noteInput.value.trim(); // get text from textarea
  if(text === '') return; // do nothing if empty

  // create a new div for the note
  const noteDiv = document.createElement('div');
  noteDiv.className = 'note';
  noteDiv.textContent = text;

  // add the note above the textarea
  main.insertBefore(noteDiv, noteInput);

  // clear the textarea
  noteInput.value = '';
});

// DELETE LAST NOTE FUNCTION
deleteBtn.addEventListener('click', function() {
  const notes = document.querySelectorAll('.note');
  if(notes.length === 0) return; // nothing to delete
  const lastNote = notes[notes.length - 1];
  lastNote.remove(); // remove last note
});
