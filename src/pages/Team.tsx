import "./Pages.css";

function Team() {
  return (
    <div className="page-container">

      <h1>Our Team</h1>

      <div className="team-card">

        <div className="team-content">

          <h3>No team 😅</h3>

          <p>
            Just me building cool projects.
          </p>

        </div>

        <img
          src="/me2.jpg"
          alt="Ankur"
          className="team-image"
        />

      </div>

    </div>
  );
}

export default Team;