
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Smartphone,
  Sparkles
} from "lucide-react";

import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={15} />
            INNOVATING THE DIGITAL FUTURE
          </div>

          <h1>
            Transforming Ideas
            Into <span>Digital Reality.</span>
          </h1>

          <p className="hero-description">
            We build intelligent digital experiences through
            innovative software, AI-powered solutions and
            creative technology that helps businesses grow.
          </p>

          {/* Only one set of navigation buttons */}
          <div className="hero-buttons">

            <Link to="/services" className="primary-btn">
              Explore Our Services
              <ArrowUpRight size={18} />
            </Link>

            <Link to="/projects" className="secondary-btn">
              View Our Work
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="hero-trust">
            <span className="trust-line"></span>
            <p>CREATING TECHNOLOGY THAT MOVES BUSINESS FORWARD</p>
          </div>

        </div>

        <div className="hero-visual">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="hero-core">
            <BrainCircuit size={100} strokeWidth={1.2} />
            <span>AI + INNOVATION</span>
          </div>

          <div className="floating-card card-mobile">
            <Smartphone size={22} />
            <div>
              <strong>Mobile Apps</strong>
              <small>Smart Experiences</small>
            </div>
          </div>

          <div className="floating-card card-ai">
            <BrainCircuit size={22} />
            <div>
              <strong>AI Solutions</strong>
              <small>Intelligent Future</small>
            </div>
          </div>

          <div className="floating-card card-web">
            <Code2 size={22} />
            <div>
              <strong>Web Development</strong>
              <small>Digital Innovation</small>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
