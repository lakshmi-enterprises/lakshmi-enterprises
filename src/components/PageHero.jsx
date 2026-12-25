export default function PageHero({ eyebrow, title, text, image, imageAlt, compact = false }) {
  return (
    <section className={compact ? 'page-hero page-hero-compact' : 'page-hero'}>
      <div className="container page-hero-grid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          {text && <p>{text}</p>}
        </div>
        {image && (
          <div className="page-hero-image">
            <ImageWithFallback src={image} alt={imageAlt} />
          </div>
        )}
      </div>
    </section>
  )
}
import ImageWithFallback from './ImageWithFallback'

