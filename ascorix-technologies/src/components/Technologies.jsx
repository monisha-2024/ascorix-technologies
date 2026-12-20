
import { Link } from "react-router-dom";

import {
  Code2,
  BrainCircuit,
  Cloud,
  Smartphone,
  Database,
  Palette,
  Globe,
  Terminal,
  ArrowUpRight
} from "lucide-react";

import "../styles/Technologies.css";

const technologies = [
  {
    icon: Code2,
    name: "React",
    category: "Frontend Development"
  },
  {
    icon: Terminal,
    name: "Python",
    category: "Programming Language"
  },
  {
    icon: Globe,
    name: "JavaScript",
    category: "Web Development"
  },
  {
    icon: Smartphone,
    name: "Flutter",
    category: "Mobile Development"
  },
  {
    icon: Cloud,
    name: "AWS Cloud",
    category: "Cloud Computing"
  },
  {
    icon: BrainCircuit,
    name: "Artificial Intelligence",
    category: "AI & Machine Learning"
  },
  {
    icon: Database,
    name: "MySQL",
    category: "Database Technology"
  },
  {
    icon: Palette,
    name: "Figma",
    category: "UI/UX Design"
  }
];

function Technologies() {
  return (
    <section className="technologies-section" id="technologies">
      <div className="tech-container">

        <div className="tech-heading">
          <span>OUR TECHNOLOGY STACK</span>

          <h2>Powered By Modern Technologies</h2>

          <p>
            We use innovative technologies to build scalable,
            intelligent and future-ready digital solutions.
          </p>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <div className="tech-card" key={index}>
                <div className="tech-icon">
                  <Icon size={30} />
                </div>

                <h3>{tech.name}</h3>
                <p>{tech.category}</p>
              </div>
            );
          })}
        </div>

        <div className="tech-cta">
          <p>Want to see how we use these technologies?</p>

          <Link to="/projects" className="tech-explore-btn">
            Explore Our Projects
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Technologies;
