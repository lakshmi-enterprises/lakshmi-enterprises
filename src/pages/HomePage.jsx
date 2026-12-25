import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'
import { ArrowRight, CheckCircle2, Clock3, ShieldCheck, Target, Users } from 'lucide-react'
import ImageWithFallback from '../components/ImageWithFallback'
import SectionHeading from '../components/SectionHeading'
import FeatureIcon from '../components/FeatureIcon'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const features = [
  { icon: Clock3, title: 'Established 2014', text: 'A commercial journey built with tenacity and a commitment to growth.' },
  { icon: ShieldCheck, title: 'Quality-focused', text: 'Testing for quality, hardness and endurance using appropriate methods.' },
  { icon: Target, title: 'Precision products', text: 'Manufacturing expertise across varied rivets and electrical contacts.' },
  { icon: Users, title: 'Customer-specific', text: 'Product, material and dimensions shaped around customer requirements.' },
]

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <span className="eyebrow">Lakshmi Enterprises · Established 2014</span>
            <h1>Precision Electrical Contacts <em>& Industrial Rivets</em></h1>
            <p>
              Manufacturing and supplying high-quality rivets and electrical contacts for customer-specific
              requirements.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/products">
                Explore products <ArrowRight size={18} />
              </Link>
              <Link className="button button-outline" to="/about">About us</Link>
            </div>
            <div className="hero-checks">
              <span><CheckCircle2 /> Manufacturing expertise</span>
              <span><CheckCircle2 /> Quality-focused production</span>
            </div>
          </div>
          <div className="home-hero-media">
            <div className="hero-media-accent" />
            <ImageWithFallback
              src={assetUrl('images/new-rivets-hero.png')}
              alt="Bimetal rivets supplied by Lakshmi Enterprises"
            />
            <div className="hero-media-label">
              <span>Precision</span>
              <strong>Built for electrical applications</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="container home-intro-grid">
          <span>Company profile</span>
          <h2>Built on precision.<br />Driven by quality.</h2>
          <p>
            Lakshmi Enterprises manufactures, supplies and exports varied rivets and electrical contacts, growing
            through experiments, evolution and recognition.
          </p>
        </div>
      </section>

      <section className="section featured-products">
        <div className="container">
          <div className="heading-row">
            <SectionHeading
              eyebrow="Featured range"
              title="Products engineered for dependable performance."
              text="A selected view of the supplied electrical contact and industrial rivet range."
            />
            <Link className="text-link" to="/products">View all products <ArrowRight size={17} /></Link>
          </div>
          <div className="featured-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.name} product={product} featured />
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <SectionHeading
            eyebrow="Why choose us"
            title="Precision with a practical customer focus."
            text="A straightforward manufacturing partner for varied customer-specific requirements."
            align="center"
          />
          <div className="feature-grid">
            {features.map((item) => <FeatureIcon key={item.title} {...item} />)}
          </div>
        </div>
      </section>
    </>
  )
}
