import PageHero from '../components/PageHero'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product catalogue"
        title="Electrical contacts & industrial rivets."
        text="Explore the supplied product range. Exact material grades, classifications and dimensions should be confirmed for each order."
        compact
      />
      <section className="section products-page-section">
        <div className="container">
          <div className="catalogue-note">
            <span>Catalogue range</span>
            <p>For quotations, share the required product type, material and dimensions.</p>
          </div>
          <div className="catalogue-grid">
            {products.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
