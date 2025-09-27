import React, { useState } from 'react';
import AddNote from './components/AddNote';
import NotesList from './components/NotesList';

const App = () => {
  const [notes, setNotes] = useState([]);

  const addNote = (note) => {
    const newNote = { ...note, id: Date.now() };
    setNotes([...notes, newNote]);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>QuickNote App</h2>
      <AddNote onAdd={addNote} />
      <NotesList notes={notes} onDelete={deleteNote} />
    </div>
  );
};

export default App;
