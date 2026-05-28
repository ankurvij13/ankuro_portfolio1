import "./Pages.css";

function Services() {
  return (
    <div className="page-container">

      <h1>Services</h1>

      <div className="service-card">
        <h3>Web Development</h3>
        <p>React, Node.js, HTML, CSS, JavaScript</p>
      </div>

      <div className="service-card">
        <h3>Desktop Applications</h3>
        <p>Qt, PyQt5, C++, Python</p>
      </div>

      <div className="service-card">
        <h3>Backend Development</h3>
        <p>Django, APIs, SQL, REST Services</p>
      </div>

    </div>
  );
}

export default Services;