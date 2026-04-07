import React, { useState } from "react";
import './App.css';

const Button = ({ text, onClick }) => (
  <button onClick={onClick} className="button">
    {text}
  </button>
);

const ServiceCard = ({ icon, title, description }) => (
  <div className="service-card">
    <div className="service-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

const PracticeAreaCard = ({ icon, title, description }) => (
  <div className="practice-card">
    <div className="practice-icon">{icon}</div>
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
);

const TestimonialCard = ({ name, role, text, rating }) => (
  <div className="testimonial-card">
    <div className="stars">{"*".repeat(rating)}</div>
    <p className="testimonial-text">"{text}"</p>
    <p className="testimonial-author">{name}</p>
    <p className="testimonial-role">{role}</p>
  </div>
);

const Navbar = () => (
  <nav>
    <h1>Law Pro Associates</h1>
    <div>
      <a href="#home">Home</a>
      <a href="#practice">Practice</a>
      <a href="#expertise">Expertise</a>
      <a href="#testimonials">Testimonials</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home">
    <h2>Expert Legal Solutions</h2>
    <p>Trusted Representation for Important Legal Matters</p>
    <Button text="Schedule Consultation" onClick={() => alert("Consultation requested")} />
  </section>
);

const PracticeAreas = () => {
  const practices = [
    { icon: "1", title: "Criminal Defense", description: "Constitutional rights protection" },
    { icon: "2", title: "Corporate Law", description: "Business formation and contracts" },
    { icon: "3", title: "Family Law", description: "Divorce, custody, adoption" },
    { icon: "4", title: "IP Protection", description: "Patents, trademarks, copyrights" },
    { icon: "5", title: "Litigation", description: "Civil and commercial disputes" },
    { icon: "6", title: "Bankruptcy", description: "Chapter 7, 11, 13 guidance" }
  ];
  return (
    <section id="practice">
      <h2>Practice Areas</h2>
      <div className="services-grid">
        {practices.map((p, i) => <ServiceCard key={i} {...p} />)}
      </div>
    </section>
  );
};

const Expertise = () => {
  const areas = [
    { icon: "A", title: "Contract Negotiation", description: "Complex legal agreements" },
    { icon: "B", title: "Court Representation", description: "State and federal courts" },
    { icon: "C", title: "Legal Research", description: "Comprehensive analysis" },
    { icon: "D", title: "Settlement", description: "Dispute resolution" },
    { icon: "E", title: "Documents", description: "Drafting and filing" },
    { icon: "F", title: "Investigation", description: "Evidence gathering" }
  ];
  return (
    <section id="expertise">
      <h2>Our Expertise</h2>
      <div className="expertise-grid">
        {areas.map((a, i) => <PracticeAreaCard key={i} {...a} />)}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Michael Johnson", role: "Corporate", text: "Exceptional legal guidance.", rating: 5 },
    { name: "Sarah Williams", role: "Family Law", text: "Compassionate and skilled.", rating: 5 },
    { name: "David Martinez", role: "Criminal", text: "Outstanding representation.", rating: 5 },
    { name: "Jennifer Lee", role: "IP", text: "Expert protection services.", rating: 5 }
  ];
  return (
    <section id="testimonials">
      <h2>Client Testimonials</h2>
      <div className="testimonials-grid">
        {testimonials.map((t, i) => <TestimonialCard key={i} {...t} />)}
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Consultation request submitted");
    setFormData({ name: '', email: '', phone: '', message: '' });
  };
  return (
    <section id="contact">
      <h2>Schedule Consultation</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
        <textarea name="message" placeholder="Legal matter..." value={formData.message} onChange={handleChange} rows="5"></textarea>
        <Button text="Request Consultation" />
      </form>
    </section>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { question: "Cost?", answer: "Depends on matter. Hourly, flat, contingency available." },
    { question: "Success rate?", answer: "Strong track record. Careful case evaluation." },
    { question: "Timeline?", answer: "Varies by complexity. Realistic expectations provided." },
    { question: "Free consultation?", answer: "Yes, free confidential consultations." },
    { question: "Satisfaction?", answer: "Priority. Open communication throughout." }
  ];
  return (
    <section id="faq">
      <h2>FAQs</h2>
      <div className="faq-container">
        {faqs.map((f, i) => (
          <div key={i} className="faq-item">
            <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
              {f.question} <span>{openIndex === i ? "-" : "+"}</span>
            </button>
            {openIndex === i && <div className="faq-answer">{f.answer}</div>}
          </div>
        ))}
      </div>
    </section>
  );
};

const Footer = () => (
  <footer>
    <div className="footer-content">
      <div className="footer-section"><h4>Law Pro</h4><p>Legal Services</p></div>
      <div className="footer-section"><h4>Contact</h4><p>555-123-4567</p><p>info@lawpro.com</p></div>
      <div className="footer-section"><h4>Hours</h4><p>Mon-Fri: 9-6 PM</p><p>24/7 Emergency</p></div>
    </div>
    <p className="footer-bottom">© 2026 Law Pro. All rights reserved.</p>
  </footer>
);

export default function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <PracticeAreas />
      <Expertise />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
