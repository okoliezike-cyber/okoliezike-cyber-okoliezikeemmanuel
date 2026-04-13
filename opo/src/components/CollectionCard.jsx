export default function CollectionCard({ title, description }) {
  return (
    <article className="collection-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
