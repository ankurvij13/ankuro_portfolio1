import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Ankur Portfolio. All rights reserved.</p>

      <div className="footer-links">
        <a
          href="https://www.instagram.com/ankuroo13/"
          target="_blank"
          rel="noreferrer"
        >
          Instagram
        </a>

        <a
          href="https://www.linkedin.com/in/ankur-vij-a14ba431/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a href="mailto:ankurvij13@gmail.com">
          Email
        </a>
      </div>
    </footer>
  );
}

export default Footer;