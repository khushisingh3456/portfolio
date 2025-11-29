import React from "react";
import "../App.css";

const EducationExperience = () => {
  const education = {
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    duration: "2021 – 2025",
    cgpa: "7.2",
  };

  const experiences = [
    {
      title: "Python Full Stack Development Intern",
      company: "Q-Spiders Software and Training Institute",
      duration: "June 2025 – Present",
      details: [
        "Trained in Python full-stack development, covering frontend (HTML, CSS, JavaScript, React.js), backend (Flask, Django), and database management (MySQL, SQL).",
        "Built projects implementing CRUD operations, REST APIs, and modular web architecture with hands-on coding practice.",
      ],
    },
    {
      title: "Deep Learning & Web Development Intern",
      company: "Indira Gandhi Delhi Technical University for Women (IGDTUW)",
      duration: "Jan 2024 – Mar 2024",
      details: [
        "Worked on deep learning and computer vision projects using TensorFlow and OpenCV.",
        "Developed full-stack integration for AI-based web applications using Django and Flask frameworks.",
      ],
    },
  ];

  return (

    <section className="education-experience-section" id="education">
  <h2 className="section-title">Education & Experience</h2>

  <div className="cards-container">
    {/* Education Card */}
    <div className="glass-card">
      <h3>Education</h3>
      <p><strong>{education.degree}</strong></p>
      <p>{education.university}</p>
      <p><em>Duration: {education.duration}</em></p>
      <p><strong>CGPA:</strong> {education.cgpa}</p>
      <hr className="divider" />
      <p className="edu-summary">
        Focused on core computer science, software engineering, and AI concepts with hands-on project work and research exposure.
      </p>
      <ul className="edu-list">
        <li>Core Subjects: Data Structures, Algorithms, DBMS, OS, AI & ML</li>
        <li>Mini Projects on Web Development and Deep Learning</li>
      </ul>
    </div>

    {/* Experience Card */}
    <div className="glass-card">
      <h3>Experience</h3>
      {experiences.map((exp, index) => (
        <div key={index} className="experience-item">
          <p><strong>{exp.title}</strong></p>
          <p>{exp.company}</p>
          <p><em>{exp.duration}</em></p>
          <ul>
            {exp.details.map((detail, i) => (
              <li key={i}>{detail}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </div> 
</section>

    
  );
};

export default EducationExperience;
