import SectionHeading from './ui/SectionHeading.jsx'
import Button from './ui/Button.jsx'

export default function NewsletterPanel() {
  return (
    <section className="newsletter-panel">
      <div>
        <SectionHeading
          eyebrow="Stay in the loop"
          title="Get first access to new releases and restocks."
        />
      </div>
      <form className="newsletter-form" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="email" className="visually-hidden">
          Email address
        </label>
        <input id="email" type="email" placeholder="you@example.com" />
        <Button type="submit" variant="primary">
          Join the list
        </Button>
      </form>
    </section>
  )
}
