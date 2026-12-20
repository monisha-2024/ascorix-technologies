
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Users,
  Layers3,
  Cpu,
  BriefcaseBusiness,
  MessageCircle
} from "lucide-react";

import "../styles/QuickLinks.css";

function QuickLinks() {
  const links = [
    {
      icon: <Users size={28} />,
      number: "01",
      title: "About Us",
      description: "Discover our vision, mission and passion for digital innovation.",
      path: "/about"
    },
    {
      icon: <Layers3 size={28} />,
      number: "02",
      title: "Our Services",
      description: "Explore innovative solutions designed to grow your business.",
      path: "/services"
    },
    {
      icon: <Cpu size={28} />,
      number: "03",
      title: "Technologies",
      description: "Explore the modern technologies behind our solutions.",
      path: "/technologies"
    },
    {
      icon: <BriefcaseBusiness size={28} />,
      number: "04",
      title: "Our Projects",
      description: "Discover our ideas, development work and digital creations.",
      path: "/projects"
    },
    {
      icon: <MessageCircle size={28} />,
      number: "05",
      title: "Contact Us",
      description: "Have an idea? Let's discuss how we can bring it to life.",
      path: "/contact"
    }
  ];

  return (
    <section className="quick-links-section" id="quick-links">

      <div className="quick-links-container">

        <div className="quick-links-heading">
          <span className="section-label">
            EXPLORE ASCORIX
          </span>

          <h2>
            Everything You Need,
            <span> All in One Place.</span>
          </h2>

          <p>
            Discover our company, explore our expertise and
            find the right digital solutions for your next idea.
          </p>
        </div>

        <div className="quick-links-grid">

          {links.map((item) => (
            <Link
              to={item.path}
              className="quick-link-card"
              key={item.number}
            >
              <div className="quick-card-top">
                <div className="quick-card-icon">
                  {item.icon}
                </div>

                <span className="quick-card-number">
                  {item.number}
                </span>
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <div className="quick-card-bottom">
                <span>Explore More</span>
                <ArrowUpRight size={20} />
              </div>
            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

export default QuickLinks;
