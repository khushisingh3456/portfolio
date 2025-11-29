import React from "react";
import { Link } from "react-scroll";
import "../App.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">My Portfolio </div>
      <ul className="nav-links">
        <li>
          <Link to="hero" smooth={true} duration={500}>Home</Link>
        </li>
        <li>
          <Link to="education" smooth={true} duration={500}>About</Link>
        </li>
        <li>
          <Link to="SkillsExplosion" smooth={true} duration={500}>Skills</Link>
        </li>
        <li>
          <Link to="projects" smooth={true} duration={500}>Projects</Link>
        </li>
        <li>
          <Link to="contact" smooth={true} duration={500}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
