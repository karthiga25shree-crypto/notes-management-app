import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        📝 NoteFlow
      </Link>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        <Link to="/notes">
          My Notes
        </Link>

        <Link to="/about">
          About
        </Link>

        <button
          className="theme-btn"
          onClick={() => setDarkMode(!darkMode)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

      </div>

    </nav>
  );
}

export default Navbar;
