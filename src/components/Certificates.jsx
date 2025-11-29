import React from "react";
import "../App.css";

const Certificates = () => {
  const certificates = [
    {
      title: "Python Full Stack Development",
      issuer: "Q-Spiders Software & Training Institute",
      date: "June 2025",
      link: "#", // optional link to certificate
    },
    {
      title: "Deep Learning & Computer Vision",
      issuer: "IGDTUW",
      date: "Mar 2024",
      link: "#",
    },
    {
      title: "NLP with Python",
      issuer: "Coursera / Online",
      date: "Dec 2024",
      link: "#",
    },
    // Add more certificates here
  ];

  return (
    <section className="certificates-section" id="certificates">
      <h2 className="section-title">Certificates</h2>

      <div className="cards-container">
        {certificates.map((cert, index) => (
          <div key={index} className="glass-card certificate-card">
            <h3>{cert.title}</h3>
            <p><strong>Issuer:</strong> {cert.issuer}</p>
            <p><em>Date:</em> {cert.date}</p>
            {cert.link && (
              <p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer" className="cert-link">
                  View Certificate
                </a>
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
