import React, { useState } from 'react';
import './Navbar.css';
import { Link } from 'react-router-dom';
import Clock from "./Clock";

function Navbar() {
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search:', searchValue);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-left">
          <a href="/" className="navbar-logo">Ankuro</a>
        </div>

        <div className="navbar-center">
          <ul className="nav-menu">

            <li className="nav-item">
              <Link to="/" className="nav-link">Home</Link>
            </li>

            <li className="nav-item dropdown">

              <span className="nav-link">
                About ▼
              </span>

              <ul className="dropdown-menu">

                <li>
                  <Link to="/team" className="dropdown-link">
                    Our Team
                  </Link>
                </li>

                <li>
                  <Link to="/mission" className="dropdown-link">
                    Mission
                  </Link>
                </li>

                <li>
                  <Link to="/careers" className="dropdown-link">
                    Careers
                  </Link>
                </li>

              </ul>

            </li>

            <li className="nav-item">
              <Link to="/services" className="nav-link">
                Services
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/blog" className="nav-link">
                Blog
              </Link>
            </li>

            <li className="nav-item">
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
            </li>

          </ul>
        </div>

        <div className="navbar-right">
          <Clock />
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              className="search-input"
              placeholder="Search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />

            <button type="submit" className="search-btn">
              🔍
            </button>
          </form>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;