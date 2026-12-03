import { useState } from "react";

function NoteCard({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [category, setCategory] = useState(note.category);

  const saveEdit = () => {
    if (!title.trim() || !content.trim()) {
      alert("Please fill all fields.");
      return;
    }

    onUpdate({
      ...note,
      title,
      content,
      category
    });

    setEditing(false);
  };

  if (editing) {
    return (
      <div className="note-card">

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Personal</option>
          <option>Study</option>
          <option>Work</option>
          <option>Ideas</option>
        </select>

        <textarea
          rows="5"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="button-group">

          <button
            className="save-btn"
            onClick={saveEdit}
          >
            Save
          </button>

          <button
            className="cancel-btn"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="note-card">

      <div className="note-header">

        <h3>
          {note.title}
        </h3>

        <span className="category">
          {note.category}
        </span>

      </div>

      <p className="note-content">
        {note.content}
      </p>

      <p className="note-date">
        Created: {note.date}
      </p>

      <div className="button-group">

        <button
          className="edit-btn"
          onClick={() => setEditing(true)}
        >
          ✏️ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => {
            if (window.confirm("Are you sure you want to delete this note?")) {
              onDelete(note.id);
            }
          }}
        >
          🗑️ Delete
        </button>

      </div>

    </div>
  );
}

export default NoteCard;
