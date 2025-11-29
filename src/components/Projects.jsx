import React, { useState, useEffect } from "react";
import "../App.css";

const Projects = () => {
  // Load projects from localStorage or start empty
  const [projects, setProjects] = useState(() => {
    return JSON.parse(localStorage.getItem("projects")) || [];
  });

  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    techStack: "",
    link: "",
  });

  // Track which project is being edited
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  const handleChange = (e) => {
    setNewProject({ ...newProject, [e.target.name]: e.target.value });
  };

  const addProject = (e) => {
    e.preventDefault();

    const projectToAdd = {
      ...newProject,
      techStack: newProject.techStack
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t !== ""),
    };

    if (editIndex !== null) {
      // If editing an existing project
      const updatedProjects = [...projects];
      updatedProjects[editIndex] = projectToAdd;
      setProjects(updatedProjects);
      setEditIndex(null);
    } else {
      // Add new project
      setProjects([projectToAdd, ...projects]);
    }

    // Reset form
    setNewProject({ title: "", description: "", techStack: "", link: "" });
  };

  const handleEdit = (index) => {
    const projectToEdit = projects[index];
    setNewProject({
      title: projectToEdit.title,
      description: projectToEdit.description,
      techStack: projectToEdit.techStack.join(", "),
      link: projectToEdit.link,
    });
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      const updatedProjects = projects.filter((_, i) => i !== index);
      setProjects(updatedProjects);
    }
  };

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">My Projects</h2>
      <p className="section-subtitle">
        A few highlights from my development journey.
      </p>

      {/* Add / Edit Project Form */}
      <form className="add-project-form glass-form" onSubmit={addProject}>
        <input
          type="text"
          name="title"
          placeholder="Project Title"
          value={newProject.title}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Short Description"
          value={newProject.description}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="techStack"
          placeholder="Tech Stack (comma separated)"
          value={newProject.techStack}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="link"
          placeholder="Project Link (GitHub / Live)"
          value={newProject.link}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn-primary">
          {editIndex !== null ? "Update Project" : "Add Project"}
        </button>
      </form>

      {/* Projects Grid */}
      <div className="projects-grid">
        {projects.length === 0 ? (
          <p className="no-projects">No projects added yet.</p>
        ) : (
          projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              {/* Edit/Delete Buttons */}
              <div className="card-actions">
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(index)}
                  title="Edit Project"
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                  title="Delete Project"
                >
                  Remove
                </button>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="tech-stack">
                {project.techStack.map((tech, idx) => (
                  <span key={idx} className="tech">
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                View Project
              </a>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default Projects;
