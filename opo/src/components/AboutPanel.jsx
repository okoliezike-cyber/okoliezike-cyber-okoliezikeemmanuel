import SectionHeading from './ui/SectionHeading.jsx'

const stats = [
  { value: '24+', label: 'Premium styles' },
  { value: '100%', label: 'Plant-based packaging' },
  { value: 'Free', label: 'Global shipping over $150' },
]

export default function AboutPanel() {
  return (
    <section className="about-panel" id="about">
      <div className="about-copy">
        <SectionHeading
          eyebrow="About OPØ"
          title="Built around quality, comfort, and a smarter footprint."
        />
        <p>
          OPØ Apparel brings together purposeful fabrics and subtle craftsmanship.
          Every seam is designed to move with your life, whether you’re running
          errands, working from home, or heading out after dark.
        </p>
      </div>
      <div className="about-stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
