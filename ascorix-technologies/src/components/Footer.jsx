
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Code2,
  Users,
  Camera,
  Mail
} from "lucide-react";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand">
            <h2>
              ASCORIX<span>TECHNOLOGIES</span>
            </h2>

            <p>
              Innovating the digital future through intelligent
              technology, creative design and powerful solutions.
            </p>

            <div className="footer-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Code2 size={19} />
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Users size={19} />
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <Camera size={19} />
              </a>

              <a href="mailto:ascorixtechsolutions@gmail.com" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/technologies">Technologies</Link>
            <Link to="/projects">Projects</Link>
          </div>

          <div className="footer-links">
            <h3>Our Services</h3>
            <Link to="/services">Web Development</Link>
            <Link to="/services">Mobile App Development</Link>
            <Link to="/services">AI & Automation</Link>
            <Link to="/services">UI/UX Design</Link>
          </div>

          <div className="footer-contact">
            <h3>Let's Connect</h3>
            <p>Have an idea? Let's make it happen.</p>

            <Link to="/contact" className="footer-contact-link">
              Contact Us <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Ascorix Technologies.
            All Rights Reserved.
          </p>

          <Link to="/" >Back to Top ↑</Link>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
