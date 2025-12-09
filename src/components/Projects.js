// components/Projects.js
import React, { useState } from "react";
import "./Projects.css";

// ⭐ Import images & video
import img55 from "../assests/projects/uixi11.png";
import img56 from "../assests/projects/app11.jpg";

import img58 from "../assests/projects/uixi22.png";


const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedMedia, setSelectedMedia] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce UI Design",
      category: "uiux",
      description: "Modern e-commerce platform with intuitive Booking experience",
      tags: ["Figma", "UI Design", "Prototyping"],
      type: "image",
      media: img55,
    },
    {
      id: 2,
      title: "App Interface",
      category: "uiux",
      description: "Mobile app design",
      tags: ["Adobe XD", "Mobile Design", "User Research"],
      type: "image",
      media: img56,
    },
    {
      id: 3,
      title: "Application Video Work",
      category: "App",
      description: "Attractive Application work",
      tags: ["React", "CSS3", "API Integration"],
      type: "video",
      media: "",
    },
    {
      id: 4,
      title: "Dashboard",
      category: "uiux",
      description: "UI/UX design for Dashboard",
      tags: ["Figma", "UX Research", "Wireframing"],
      type: "image",
      media: img58,
    },

  ];

  const filters = [
    { id: "all", name: "All Projects" },
    { id: "uiux", name: "UI/UX Design" },
    { id: "App", name: "App Development" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title scroll-animate">My Projects</h2>

        {/* Filters */}
        <div className="project-filters scroll-animate">
          {filters.map((filter) => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? "active" : ""
                }`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.name}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="row project-grid">
          {filteredProjects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.id}>
              <div
                className="project-card scroll-animate"
                onClick={() =>
                  setSelectedMedia({
                    type: project.type,
                    media: project.media,
                  })
                }
              >
                <div className="project-image">
                  {project.type === "image" ? (
                    <img src={project.media} alt={project.title} />
                  ) : (
                    <video src={project.media} muted autoPlay loop />
                  )}

                  <div className="project-overlay">
                    <button className="view-project">View Project</button>
                  </div>
                </div>

                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ⭐ MODAL (Image or Video)*/}
        {selectedMedia && (
          <div
            className="image-modal"
            onClick={() => setSelectedMedia(null)}
          >
            <div className="image-modal-content">
              {selectedMedia.type === "image" ? (
                <img src={selectedMedia.media} alt="Preview" />
              ) : (
                <video
                  src={selectedMedia.media}
                  controls
                  autoPlay
                  loop
                  style={{ maxWidth: "95%", maxHeight: "95vh" }}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
