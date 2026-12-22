import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import "./Projects.css";

import projects from "../data/projects";

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">Featured Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={project.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="project-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />
            </div>

            <div className="project-content">
              {project.category && (
                <span className="project-category">{project.category}</span>
              )}
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>

            {/* ye project-content ke bahar hai */}
            <div className="project-links">
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="live-btn"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>

              <a href={project.github} target="_blank" rel="noreferrer">
                <FaGithub size={18} />
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;