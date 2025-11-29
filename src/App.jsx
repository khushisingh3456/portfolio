// src/App.jsx
import React from "react";
import AnimatedBackground from "./components/AnimatedBackground.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import SkillsExplosion from "./components/SkillsExplosion.jsx";


import EducationExperience from "./components/EducationExperience.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";
import Certificates from "./components/Certificates.jsx";


function App() {
  return (
    <div className="relative text-white">
      {/* Animated Particle Background */}
      <AnimatedBackground />

      {/* Main Content Overlay */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <SkillsExplosion />
    
        
        <EducationExperience />
        <Projects />
        <Certificates/>
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;
