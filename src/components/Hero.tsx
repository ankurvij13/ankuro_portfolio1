import React from 'react';
import './Hero.css';
import bgImage from '../tony-stark-space.jpg';

function Hero() {
  const heroStyle = {
  backgroundImage: `
    linear-gradient(
      135deg,
      rgba(40, 44, 52, 0.85),
      rgba(30, 34, 39, 0.85)
    ),
    url('/batman-gotham.jpg')
  `,
};

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-content">
        <h1 className="hero-title">Gabru di check kar taur baliye</h1>
        <p className="hero-subtitle">Showcasing my work, skills, and projects</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">View My Work</button>
          <button className="btn btn-secondary">Get in Touch</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
