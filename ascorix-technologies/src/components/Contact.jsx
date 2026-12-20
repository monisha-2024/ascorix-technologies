
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  ArrowUpRight
} from "lucide-react";

import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.service ||
      !formData.message.trim()
    ) {
      alert("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const subject = encodeURIComponent(
      `New Project Enquiry - ${formData.service}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Interested Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href =
  `mailto:ascorixtechsolutions@gmail.com?subject=${subject}&body=${body}`;
}

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>

          <h2>Let's Build Something Amazing Together</h2>

          <p>
            Have an idea or a project in mind? Connect with
            our team and let's turn your vision into reality.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-info">
            <h3>Let's Start a Conversation</h3>

            <p>
              We are ready to help you with your next
              digital transformation journey.
            </p>

            <div className="contact-detail">
              <div><Mail size={21} /></div>
              <span>
                <strong>Email</strong>
                <a href="mailto:ascorixtechsolutions@gmail.com">
                  ascorixtechsolutions@gmail.com
                </a>
              </span>
            </div>

            <div className="contact-detail">
              <div><Phone size={21} /></div>
              <span>
               <strong>Phone</strong>
<a href="tel:+919342652388">
  +91 9342652388
</a>
              </span>
            </div>

            <div className="contact-detail">
              <div><MapPin size={21} /></div>
              <span>
                <strong>Location</strong>
                Tamil Nadu, India
              </span>
            </div>

            <div className="contact-decoration">
              <ArrowUpRight size={90} />
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>

            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label htmlFor="service">Interested Service</label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option value="Web Development">Web Development</option>
              <option value="Mobile App Development">
                Mobile App Development
              </option>
              <option value="AI & Automation">AI & Automation</option>
              <option value="UI/UX Design">UI/UX Design</option>
              <option value="Other">Other</option>
            </select>

            <label htmlFor="message">Your Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell us about your project..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <button type="submit">
              Send Message
              <Send size={17} />
            </button>

          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
