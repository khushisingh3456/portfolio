import React, { useEffect, useState } from "react";
import "../App.css";

const SkillsExplosion = () => {
  const [showSkills, setShowSkills] = useState(false);

  const skills = ["Python", "SQL", "DSA with C++", "ReactJS", "JavaScript", "Django", "Django REST", "REST API", "FastAPI", "MongoDB", "AI", "ML", "DL", "NLP"];

  useEffect(() => {
    const timer = setTimeout(() => setShowSkills(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="skills-explosion" id = "SkillsExplosion">
      <h2 className="section-title">Skills</h2>
      <div className={`skills-bubbles ${showSkills ? "active" : ""}`}>
        {skills.map((skill, index) => (
          <span key={index} className="bubble">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
};

export default SkillsExplosion;
