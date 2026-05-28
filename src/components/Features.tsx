import "./Features.css";

function Features() {
  const features = [
    {
      title: "Web Development",
      description:
        "Building responsive and modern web applications using React and JavaScript.",
    },
    {
      title: "Backend Development",
      description:
        "Creating APIs and backend systems with Node.js and databases.",
    },
    {
      title: "Learning AI & Mobile",
      description:
        "Exploring AI tools and React Native mobile app development.",
    },
  ];

  return (
    <section className="features" id="features">
      <h2 className="features-heading">What I Do</h2>

      <div className="features-container">
        {features.map((feature, index) => (
          <div className="feature-card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;