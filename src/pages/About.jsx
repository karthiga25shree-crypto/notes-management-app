function About() {
  return (
    <main className="about-page">

      <div className="about-card">

        <div className="about-icon">
          📝
        </div>

        <h1>
          About NoteFlow
        </h1>

        <p>
          NoteFlow is a responsive Notes Management
          Application developed using React.js and Vite.
          It allows users to create, view, edit, delete
          and search notes.
        </p>

        <div className="technology-list">

          <div>
            <strong>Frontend</strong>
            <span>React.js + Vite</span>
          </div>

          <div>
            <strong>Language</strong>
            <span>JavaScript</span>
          </div>

          <div>
            <strong>Styling</strong>
            <span>HTML5 + CSS3</span>
          </div>

          <div>
            <strong>Storage</strong>
            <span>Local Storage</span>
          </div>

          <div>
            <strong>Routing</strong>
            <span>React Router</span>
          </div>

        </div>

      </div>

    </main>
  );
}

export default About;
