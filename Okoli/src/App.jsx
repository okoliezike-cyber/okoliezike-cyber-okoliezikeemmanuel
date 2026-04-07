import React from "react";

// Reusable Button Component
const Button = ({ text, onClick }) => (
  <button
    onClick={onClick}
    className="bg-blue-600 text-white px-4 py-2 rounded-2xl shadow hover:bg-blue-700 transition"
  >
    {text}
  </button>
);

// Reusable Card Component
const Card = ({ title, description }) => (
  <div className="p-4 shadow rounded-2xl bg-white">
    <h3 className="text-xl font-bold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

// Navbar Component
const Navbar = () => (
  <nav className="flex justify-between items-center p-4 shadow bg-white">
    <h1 className="text-2xl font-bold">MySite</h1>
    <div className="space-x-4">
      <a href="#home">Home</a>
      <a href="#services">Services</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>
);

// Hero Section
const Hero = () => (
  <section id="home" className="text-center py-20 bg-gray-100">
    <h2 className="text-4xl font-bold mb-4">Welcome to My Website</h2>
    <p className="mb-6">Built with reusable React components</p>
    <Button text="Get Started" onClick={() => alert("Started!")} />
  </section>
);

// Services Section using reusable Card
const Services = () => {
  const services = [
    { title: "Web Design", description: "Modern and responsive design" },
    { title: "Development", description: "Fast and scalable apps" },
    { title: "SEO", description: "Improve your visibility" },
  ];

  return (
    <section id="services" className="py-20 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <Card key={index} {...service} />
        ))}
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => (
  <section id="contact" className="py-20 bg-gray-100 text-center">
    <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
    <Button text="Send Message" onClick={() => alert("Message Sent!")} />
  </section>
);

// Footer
const Footer = () => (
  <footer className="text-center p-4 bg-black text-white">
    <p>© 2026 MySite. All rights reserved.</p>
  </footer>
);

// Main App Component
export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
