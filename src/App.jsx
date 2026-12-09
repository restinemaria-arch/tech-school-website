import React from "react";
import "./App.css";
import { createRoot } from "react-dom/client";

// Placeholder photos. Swap each URL for your own image,
// e.g. import logo from "./assets/team.jpg" and use that instead.
const IMAGES = {
  hero: "https://picsum.photos/seed/novatech-hero/1600/800",
  about: "https://picsum.photos/seed/novatech-about/900/700",
  webDesign:"/web desgin.jpg",
  repair: "/index.jpg",
  consultation: "/consultation.jpg",
};

const SERVICES = [
  {
    title: "Web Design",
    text: "Creating beautiful, fast websites that fit your brand.",
    image: IMAGES.webDesign,
  },
  {
    title: "Computer Repair",
    text: "Repairing computers and laptops, hardware and software.",
    image: IMAGES.repair,
  },
  {
    title: "Consultation",
    text: "Helping you find the right technology solution.",
    image: IMAGES.consultation,
  },
];

const App = () => {
  return (
    <>
      <header className="site-header">
        <h1 className="logo">NovaTech</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          style={{ backgroundImage: `url(${IMAGES.hero})` }}
        >
          <div className="hero-overlay">
            <h2>Technology that works for your business</h2>
            <p>We provide reliable services for our customers.</p>
            <a className="btn" href="#services">
              Learn More
            </a>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="about-text">
            <h3>About Us</h3>
            <p>
              We are committed to providing quality services and making our
              customers happy.
            </p>
          </div>
          <img src={IMAGES.about} alt="The NovaTech team at work" />
        </section>

        <section className="section services" id="services">
          <h3>Our Services</h3>
          <div className="cards">
            {SERVICES.map((s) => (
              <article className="card" key={s.title}>
                <img src={s.image} alt={s.title} />
                <div className="card-body">
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact" id="contact">
          <h3>Contact Us</h3>
          <div className="contact-form">
            <input type="text" placeholder="Your Name" aria-label="Your name" />
            <input
              type="email"
              placeholder="Your Email"
              aria-label="Your email"
            />
            <textarea placeholder="Your Message" aria-label="Your message" />
            <button className="btn" type="button">
              Send Message
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 NovaTech. All Rights Reserved.</p>
      </footer>
    </>
  );
};

export default App;