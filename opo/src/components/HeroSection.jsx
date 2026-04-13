import Button from './ui/Button.jsx'

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">New season drop</span>
        <h1>Modern wardrobe staples made to move with you.</h1>
        <p>
          Discover clean fits, premium fabrics, and timeless pieces designed for
          every day. Built sustainably and styled to last.
        </p>
        <div className="hero-actions">
          <Button href="#products" variant="primary">
            Shop collection
          </Button>
          <Button href="#about" variant="secondary">
            Our story
          </Button>
        </div>
      </div>
      <div className="hero-card">
        <p className="hero-card-title">Featured drop</p>
        <p>
          Soft-touch essentials, elevated basics, and versatile layering made with
          recycled fibers.
        </p>
      </div>
    </section>
  )
}
