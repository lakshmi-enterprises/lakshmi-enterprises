import { ArrowUpRight } from 'lucide-react'
import ImageWithFallback from './ImageWithFallback'

export default function ProductCard({ product, featured = false }) {
  const query = encodeURIComponent(`Hello Lakshmi Enterprises, I am interested in ${product.name}.`)

  return (
    <article
      className={[
        'product-card',
        featured ? 'product-card-featured' : '',
        product.category === 'Contact shapes' ? 'product-card-shape' : '',
      ].filter(Boolean).join(' ')}
    >
      <div className="product-card-image">
        <ImageWithFallback src={product.image} alt={product.alt} />
      </div>
      <div className="product-card-copy">
        <span>{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-card-footer">
          <small>{product.applications}</small>
          <a
            href={`https://wa.me/917715945232?text=${query}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Enquire about ${product.name}`}
          >
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  )
}
