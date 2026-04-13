import SectionHeading from './ui/SectionHeading.jsx'
import ProductCard from './ProductCard.jsx'
import { products } from './brandData.js'

export default function ProductsPanel() {
  return (
    <section className="products-panel" id="products">
      <SectionHeading eyebrow="Featured styles" title="Shop the current edit." />
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
    </section>
  )
}
