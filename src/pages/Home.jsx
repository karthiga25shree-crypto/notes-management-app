import { Link } from "react-router-dom";

function Home({ notes }) {
  const study = notes.filter(
    (note) => note.category === "Study"
  ).length;

  const work = notes.filter(
    (note) => note.category === "Work"
  ).length;

  const personal = notes.filter(
    (note) => note.category === "Personal"
  ).length;

  return (
    <main>

      <section className="hero">

        <div className="hero-content">

          <span className="welcome">
            WELCOME TO NOTE FLOW
          </span>

          <h1>
            Organize your ideas.
            <br />
            Manage your notes.
          </h1>

          <p>
            Create, edit, search and manage your notes
            easily with this React Notes Management
            Application.
          </p>

          <Link to="/notes">
            <button className="primary-btn">
              Start Taking Notes →
            </button>
          </Link>

        </div>

        <div className="hero-icon">
          📝
        </div>

      </section>

      <section className="stats">

        <div className="stat-card">
          <h2>{notes.length}</h2>
          <p>Total Notes</p>
        </div>

        <div className="stat-card">
          <h2>{study}</h2>
          <p>Study Notes</p>
        </div>

        <div className="stat-card">
          <h2>{work}</h2>
          <p>Work Notes</p>
        </div>

        <div className="stat-card">
          <h2>{personal}</h2>
          <p>Personal Notes</p>
        </div>

      </section>

      <section className="features">

        <div className="feature">
          <div>✍️</div>
          <h3>Create</h3>
          <p>
            Quickly create and save your notes.
          </p>
        </div>

        <div className="feature">
          <div>🔍</div>
          <h3>Search</h3>
          <p>
            Find notes quickly using search.
          </p>
        </div>

        <div className="feature">
          <div>💾</div>
          <h3>Local Storage</h3>
          <p>
            Notes remain saved after refreshing.
          </p>
        </div>

        <div className="feature">
          <div>📱</div>
          <h3>Responsive</h3>
          <p>
            Works on desktop, tablet and mobile.
          </p>
        </div>

      </section>

    </main>
  );
}

export default Home;
