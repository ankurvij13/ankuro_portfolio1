import "./Blog.css";

function Blog() {
  return (
    <div className="blog-page">

      {/* Hero */}
      <section className="blog-hero">

        <div className="hero-content">
          <h1>My Developer Blog</h1>

          <p>
            Thoughts, tutorials, projects, and experiences
            from my software development journey.
          </p>
        </div>

      </section>

      {/* Layout */}
      <div className="blog-layout">

        {/* Main Content */}
        <main className="blog-main">

          <article className="blog-post">

            <h2>Building Modern React Applications</h2>

            <p className="post-meta">
              May 2026 by <strong>Ankur</strong>
            </p>

            {/* 
            <img
              src="/me2.jpg"
              alt="blog"
              className="blog-image"
            />
            */}

            <p>
              React has become one of the most powerful frontend
              libraries for building scalable user interfaces.
            </p>

            <p>
              In this article, I discuss reusable components,
              routing, layouts, TypeScript integration, and
              responsive design systems.
            </p>

            <button>Read More</button>

          </article>

          <article className="blog-post">

            <h2>Why TypeScript Improves Developer Experience</h2>

            <p className="post-meta">
              May 2026 by <strong>Ankur</strong>
            </p>

            <p>
              TypeScript helps catch bugs early and makes
              large applications easier to maintain.
            </p>

            <button>Read More</button>

          </article>

        </main>

        {/* Sidebar */}
        <aside className="blog-sidebar">

          <div className="sidebar-card">
            <h3>About</h3>

            <p>
              Software developer passionate about React,
              backend systems, UI design, and desktop apps.
            </p>
          </div>

          <div className="sidebar-card">

            <h3>Categories</h3>

            <ul>
              <li>React</li>
              <li>TypeScript</li>
              <li>Backend</li>
              <li>UI/UX</li>
              <li>Career</li>
            </ul>

          </div>

          <div className="sidebar-card">

            <h3>Follow Me</h3>

            <ul>
              <li>GitHub</li>
              <li>LinkedIn</li>
              <li>Instagram</li>
            </ul>

          </div>

        </aside>

      </div>

    </div>
  );
}

export default Blog;