import React from "react";
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [errors, setErrors] = useState({
    title: "",
    content: "",
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const validateForm = () => {
    const newErrors = {
      title: "",
      content: "",
    };

    if (!title.trim()) {
      newErrors.title = "Please enter a title.";
    }

    if (!content.trim()) {
      newErrors.content = "Please enter some content.";
    }

    setErrors(newErrors);

    return !newErrors.title && !newErrors.content;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const now = new Date().toISOString();

    if (editingId) {
      setNotes(
        notes.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                lastEdited: now,
              }
            : note
        )
      );

      setEditingId(null);
    } else {
      const newNote = {
        id: Date.now(),
        title: title.trim(),
        content: content.trim(),
        lastEdited: now,
      };

      setNotes([newNote, ...notes]);
    }

    setTitle("");
    setContent("");
    setErrors({
      title: "",
      content: "",
    });
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);

    setErrors({
      title: "",
      content: "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");

    setErrors({
      title: "",
      content: "",
    });
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (date) => {
    return new Date(date).toLocaleString([], {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="small-heading">YOUR PERSONAL SPACE</p>
          <h1>My Notes ✨</h1>
          <p className="subtitle">
            Write down your thoughts, ideas & little reminders.
          </p>
        </div>

        <div className="note-count">
          <span>{notes.length}</span>
          <small>{notes.length === 1 ? "Note" : "Notes"}</small>
        </div>
      </header>

      <main className="container">
        <section className="editor-card">
          <div className="card-heading">
            <div>
              <h2>{editingId ? "Edit your note" : "Create a new note"}</h2>
              <p>
                {editingId
                  ? "Make your changes and save them."
                  : "What's on your mind today?"}
              </p>
            </div>

            <span className="sparkle">✦</span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Title</label>

              <input
                type="text"
                placeholder="Give your note a title..."
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) {
                    setErrors({ ...errors, title: "" });
                  }
                }}
              />

              {errors.title && (
                <span className="error">{errors.title}</span>
              )}
            </div>

            <div className="input-group">
              <label>Content</label>

              <textarea
                placeholder="Start writing your thoughts..."
                value={content}
                onChange={(e) => {
                  setContent(e.target.value);
                  if (errors.content) {
                    setErrors({ ...errors, content: "" });
                  }
                }}
              />

              {errors.content && (
                <span className="error">{errors.content}</span>
              )}
            </div>

            <div className="form-buttons">
              <button className="save-btn" type="submit">
                {editingId ? "Save Changes ✨" : "Add Note ✨"}
              </button>

              {editingId && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={cancelEdit}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="notes-section">
          <div className="notes-header">
            <div>
              <h2>Your Notes</h2>
              <p>Keep your thoughts safe & organized.</p>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">☁</div>

              <h3>
                {search ? "No notes found" : "Your notebook is empty"}
              </h3>

              <p>
                {search
                  ? "Try searching for something else."
                  : "Create your first note and let your thoughts live here."}
              </p>
            </div>
          ) : (
            <div className="notes-grid">
              {filteredNotes.map((note) => (
                <article className="note-card" key={note.id}>
                  <div className="note-top">
                    <span className="note-dot"></span>

                    <div className="note-actions">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(note)}
                        title="Edit note"
                      >
                        ✎
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(note.id)}
                        title="Delete note"
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  <h3>{note.title}</h3>

                  <p className="note-content">{note.content}</p>

                  <div className="note-footer">
                    <span>Last edited</span>
                    <span>{formatDate(note.lastEdited)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Made with ♡ · Your notes stay saved in your browser</p>
      </footer>
    </div>
  );
}

export default App;