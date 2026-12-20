
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ExternalLink
} from "lucide-react";

import "../styles/Projects.css";

const projects = [
  {
    number: "01",
    title: "AI Smart Solutions",
    category: "Artificial Intelligence",
    description:
      "Intelligent AI-powered solutions designed to automate processes and improve business efficiency.",
    technologies: ["Python", "AI", "Machine Learning"],
    color: "project-blue"
  },
  {
    number: "02",
    title: "Modern Web Platform",
    category: "Web Development",
    description:
      "Responsive and high-performance web applications built to deliver seamless digital experiences.",
    technologies: ["React", "JavaScript", "CSS"],
    color: "project-purple"
  },
  {
    number: "03",
    title: "Mobile App Experience",
    category: "App Development",
    description:
      "User-friendly mobile applications designed to connect businesses with customers.",
    technologies: ["Flutter", "UI/UX", "Firebase"],
    color: "project-cyan"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span>OUR PORTFOLIO</span>

          <h2>Ideas Transformed Into Reality</h2>

          <p>
            Explore how technology and creativity come together
            to create meaningful digital experiences.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>

              <div className={`project-visual ${project.color}`}>
                <span className="project-number">
                  {project.number}
                </span>

                <div className="project-visual-icon">
                  <ArrowUpRight size={55} />
                </div>

                <span className="project-category">
                  {project.category}
                </span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <Link to="/contact" className="project-link">
                  Discuss a Similar Project
                  <ExternalLink size={16} />
                </Link>
              </div>

            </div>
          ))}
        </div>

        <div className="projects-cta">
          <h3>Have an Idea for Your Next Project?</h3>

          <p>
            Let's work together to turn your ideas into powerful
            digital solutions.
          </p>

          <Link to="/contact" className="projects-cta-btn">
            Start Your Project
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Projects;
