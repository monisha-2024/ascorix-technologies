
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Target,
  Eye,
  Lightbulb,
  Users,
  ShieldCheck,
  Rocket
} from "lucide-react";

import "../styles/About.css";

function About() {
  const highlights = [
    {
      icon: <Lightbulb size={23} />,
      title: "Innovation First",
      description: "Creative thinking and modern technology."
    },
    {
      icon: <Users size={23} />,
      title: "Client Focused",
      description: "Solutions designed around business needs."
    },
    {
      icon: <ShieldCheck size={23} />,
      title: "Quality Driven",
      description: "Reliable and scalable digital solutions."
    },
    {
      icon: <Rocket size={23} />,
      title: "Future Ready",
      description: "Building technology for tomorrow."
    }
  ];

  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-visual">
          <div className="about-glow"></div>

          <div className="about-main-card">
            <div className="about-symbol">
              <Rocket size={65} />
            </div>
            <h3>Ideas Into Innovation</h3>
            <p>Building the Digital Future</p>
          </div>

          <div className="about-mini-card">
            <span>OUR APPROACH</span>
            <strong>Think. Create. Innovate.</strong>
          </div>
        </div>

        <div className="about-content">
          <span className="about-label">ABOUT ASCORIX</span>

          <h2>
            Empowering Businesses Through
            <span> Technology & Innovation.</span>
          </h2>

          <p className="about-description">
            Ascorix Technologies is a technology-driven company
            focused on creating innovative digital solutions.
            We combine software development, artificial intelligence
            and creative design to help businesses move forward
            in a connected world.
          </p>

          <div className="about-purpose">

            <div className="purpose-item">
              <Target size={25} />
              <div>
                <h3>Our Mission</h3>
                <p>
                  To deliver smart, reliable and innovative
                  technology solutions that create meaningful
                  value for businesses.
                </p>
              </div>
            </div>

            <div className="purpose-item">
              <Eye size={25} />
              <div>
                <h3>Our Vision</h3>
                <p>
                  To shape a smarter digital future through
                  creativity, technology and continuous innovation.
                </p>
              </div>
            </div>

          </div>

          <Link to="/services" className="about-explore-btn">
            Explore Our Services
            <ArrowUpRight size={18} />
          </Link>

        </div>
      </div>

      <div className="about-highlights">
        {highlights.map((item, index) => (
          <div className="highlight-item" key={index}>
            <div className="highlight-icon">{item.icon}</div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default About;
