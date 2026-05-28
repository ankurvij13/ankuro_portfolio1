import "./SkillsPanel.css";

function SkillsPanel() {
  return (
    <div className="skills-section">

      <div className="skills-box">

        <h2>Developer Skills</h2>

        <label className="skill-item">
          <input type="checkbox" />
          Python
        </label>

        <label className="skill-item">
          <input type="checkbox" />
          C++
        </label>

        <label className="skill-item">
          <input type="checkbox" />
          React
        </label>

        <label className="skill-item">
          <input type="checkbox" />
          Django
        </label>

      </div>

      <div className="skills-box">

        <h2>Preferred Role</h2>

        <label className="skill-item">
          <input type="radio" name="role" />
          Backend Developer
        </label>

        <label className="skill-item">
          <input type="radio" name="role" />
          Full Stack Developer
        </label>

        <label className="skill-item">
          <input type="radio" name="role" />
          Desktop App Developer
        </label>

      </div>

    </div>
  );
}

export default SkillsPanel;