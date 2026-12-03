import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import About from "./pages/About";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");

    return savedNotes
      ? JSON.parse(savedNotes)
      : [
          {
            id: 1,
            title: "Welcome to NoteFlow",
            content:
              "This is your first note. You can edit, delete and search your notes.",
            category: "Personal",
            date: new Date().toLocaleDateString()
          },
          {
            id: 2,
            title: "React Learning",
            content:
              "Learn React components, hooks and React Router.",
            category: "Study",
            date: new Date().toLocaleDateString()
          }
        ];
  });

  const [darkMode, setDarkMode] = useState(false);

  const saveNotes = (updatedNotes) => {
    setNotes(updatedNotes);
    localStorage.setItem("notes", JSON.stringify(updatedNotes));
  };

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(),
      date: new Date().toLocaleDateString()
    };

    saveNotes([newNote, ...notes]);
  };

  const updateNote = (updatedNote) => {
    const updatedNotes = notes.map((note) =>
      note.id === updatedNote.id ? updatedNote : note
    );

    saveNotes(updatedNotes);
  };

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(
      (note) => note.id !== id
    );

    saveNotes(updatedNotes);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Routes>

        <Route
          path="/"
          element={<Home notes={notes} />}
        />

        <Route
          path="/notes"
          element={
            <Notes
              notes={notes}
              addNote={addNote}
              updateNote={updateNote}
              deleteNote={deleteNote}
            />
          }
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </div>
  );
}

export default App;
