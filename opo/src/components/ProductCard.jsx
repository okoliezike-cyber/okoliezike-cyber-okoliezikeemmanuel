import Button from './ui/Button.jsx'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-badge">{product.tag}</div>
      <div className="product-image" aria-hidden="true"></div>
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <div className="product-footer">
        <span className="price">{product.price}</span>
        <Button href="#" variant="ghost">
          View
        </Button>
      </div>
    </article>
  )
}
