import React, { useEffect, useState } from "react";
import AnimatedBackground from "./AnimatedBackground";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import "../App.css";

const Hero = () => {
  const [text, setText] = useState("");
  const fullText = "Python Full Stack Developer";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="hero-section">
      <AnimatedBackground />

      <div className="hero-layout">
        {/* Left: Animated Avatar */}
        <div className="avatar-container">
          <img
            src="/assets/avatar.jpg"
            alt="Khushi Singh"
            className="hero-avatar animated-avatar"
          />
        </div>

        {/* Right: Intro */}
        <div className="hero-card glass-effect">
          <h1 className="hero-name">
            Hi, I’m <span className="highlight">Khushi Singh</span>
          </h1>

          <p className="hero-title">
            {text}
            <span className="cursor">|</span>
          </p>

          <p className="hero-intro">
            I build <span className="highlight">scalable web applications</span>{" "}
            using <span className="highlight">Django</span> &{" "}
            <span className="highlight">React.js</span>, and work on{" "}
            <span className="highlight">AI, ML, and Deep Learning</span> projects
            to solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="btn-primary">
              Get in Touch
            </a>
            <a
              href="/assets/Khushi__Singh__CV.pdf"
              className="btn-outline"
              target="_blank"
              rel="noreferrer"
            >
              Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/khushisingh3456/"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/khushi-singh-566961255/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
