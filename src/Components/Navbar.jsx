import React from 'react'
import { FaEnvelope, FaLinkedin, FaMedium, FaGithub, FaCog } from "react-icons/fa";
import "./Navbar.css"

const Navbar = () => {
  return (
    <header className="navbar">
      {/* Left - Logo/Name */}
      <div className="logo">
        <span className="bold">Yogesh Dhakal</span>
      </div>

      {/* Middle - Navigation Links */}
      <nav className="nav-links">
        <a href="#hero">Home</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#cv">CV</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* Right - Social Icons */}
      <div className="social-icons">
        <a href="mailto:dhakalyogesh7@gmail.com"><FaEnvelope /></a>
        <a href="https://linkedin.com/in/yogeshdhakal"><FaLinkedin /></a>
        <a href="https://medium.com/@dhakalyogesh7"><FaMedium /></a>
        <a href="https://github.com/yourusername"><FaGithub /></a>
        
      </div>
    </header>
  );
}

export default Navbar
