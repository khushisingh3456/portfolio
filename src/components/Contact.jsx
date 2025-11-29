import React from "react";
import "../App.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2>Contact Me</h2>
      <p>Let’s collaborate! Reach out via email or connect on LinkedIn / GitHub.</p>
      <div className="contact-buttons">
        <a href="mailto:your.email@example.com" className="btn">Email Me</a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" className="btn">LinkedIn</a>
        <a href="https://github.com/yourusername" target="_blank" className="btn">GitHub</a>
      </div>
    </section>
  );
};

export default Contact;
