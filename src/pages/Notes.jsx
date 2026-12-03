import { useState } from "react";
import NoteForm from "../components/NoteForm";
import NoteCard from "../components/NoteCard";

function Notes({
  notes,
  addNote,
  updateNote,
  deleteNote
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredNotes = notes.filter((note) => {

    const searchMatch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All" ||
      note.category === category;

    return searchMatch && categoryMatch;
  });

  return (
    <main className="notes-page">

      <div className="page-heading">

        <div>
          <span className="welcome">
            MY NOTES
          </span>

          <h1>
            Notes Management
          </h1>

          <p>
            Create, organize and manage your notes.
          </p>
        </div>

        <div className="note-count">
          {notes.length} Notes
        </div>

      </div>

      <div className="notes-layout">

        <aside>
          <NoteForm addNote={addNote} />
        </aside>

        <section>

          <div className="search-container">

            <input
              type="text"
              placeholder="🔍 Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All</option>
              <option>Personal</option>
              <option>Study</option>
              <option>Work</option>
              <option>Ideas</option>
            </select>

          </div>

          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <div>📭</div>

              <h2>
                No notes found
              </h2>

              <p>
                Try another search or create a new note.
              </p>
            </div>
          ) : (
            <div className="notes-grid">

              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onUpdate={updateNote}
                  onDelete={deleteNote}
                />
              ))}

            </div>
          )}

        </section>

      </div>

    </main>
  );
}

export default Notes;
