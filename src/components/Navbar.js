import React from 'react';
import { Link } from 'react-scroll';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <a className="navbar-brand" href="#!">My Website</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="home" spy={true} smooth={true} offset={-70} duration={500}>Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="about" spy={true} smooth={true} offset={-70} duration={500}>About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="projects" spy={true} smooth={true} offset={-70} duration={500}>Projects</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="resume" spy={true} smooth={true} offset={-70} duration={500}>Resume</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="contact" spy={true} smooth={true} offset={-70} duration={500}>Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
