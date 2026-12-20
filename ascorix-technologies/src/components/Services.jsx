import { Link } from "react-router-dom";
import {
  Smartphone,
  Globe,
  BrainCircuit,
  Palette,
  ArrowUpRight
} from "lucide-react";

import "../styles/Services.css";

function Services() {

  const services = [
    {
      number: "01",
      icon: <Smartphone size={30} />,
      title: "Mobile App Development",
      description:
        "Powerful Android and iOS applications designed to deliver seamless mobile experiences.",
      tags: ["Android", "iOS", "Flutter"]
    },
    {
      number: "02",
      icon: <Globe size={30} />,
      title: "Web App Development",
      description:
        "Scalable, responsive and high-performance web applications built for modern businesses.",
      tags: ["React", "JavaScript", "Web Apps"]
    },
    {
      number: "03",
      icon: <BrainCircuit size={30} />,
      title: "AI & Automation",
      description:
        "Intelligent AI solutions, smart chatbots and workflow automation to transform business operations.",
      tags: ["AI", "Machine Learning", "Automation"]
    },
    {
      number: "04",
      icon: <Palette size={30} />,
      title: "UI/UX Design",
      description:
        "Creative and user-friendly interfaces that combine beautiful visuals with meaningful experiences.",
      tags: ["Figma", "Wireframes", "Prototyping"]
    }
  ];

  return (
    <section className="services-section" id="services">

      <div className="services-container">

        <div className="section-heading">
          <span className="section-label">WHAT WE DO</span>

          <h2>
            Our <span>Digital Services</span>
          </h2>

          <p>
            Innovative technology solutions designed to
            accelerate your business and shape the future.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service) => (
            <div className="service-card" key={service.number}>

              <div className="service-top">
                <div className="service-icon">
                  {service.icon}
                </div>

                <span className="service-number">
                  {service.number}
                </span>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

     
<Link to="/contact" className="service-link">
  Learn More
  <ArrowUpRight size={18} />
</Link>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;
