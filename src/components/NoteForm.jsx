import { useState } from "react";

function NoteForm({ addNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Please enter both title and content.");
      return;
    }

    addNote({
      title,
      content,
      category
    });

    setTitle("");
    setContent("");
    setCategory("Personal");
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>

      <h2>➕ Create New Note</h2>

      <input
        type="text"
        placeholder="Enter note title..."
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
        rows="6"
        placeholder="Write your note here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button className="add-btn" type="submit">
        Add Note
      </button>

    </form>
  );
}

export default NoteForm;
