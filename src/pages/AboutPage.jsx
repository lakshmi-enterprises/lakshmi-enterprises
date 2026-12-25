import { Link } from 'react-router-dom'
import { assetUrl } from '../utils/assetUrl'
import { ArrowRight, Award, Target } from 'lucide-react'
import PageHero from '../components/PageHero'
import ImageWithFallback from '../components/ImageWithFallback'
import SectionHeading from '../components/SectionHeading'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A journey shaped by tenacity and transformation."
        text="Established in 2014, Lakshmi Enterprises manufactures, supplies and exports varied rivets and electrical contacts."
        image={assetUrl('images/company-history.jpg')}
        imageAlt="Lakshmi Enterprises company history brochure"
      />
      <section className="section about-story">
        <div className="container story-grid">
          <div>
            <SectionHeading
              eyebrow="Our beginning"
              title="2014 marked the start of a focused commercial journey."
              text="Lakshmi Enterprises began with undaunted tenacity to transform ambitions into achievements."
            />
            <p>
              Manufacturing, supplying and exporting high-quality and varied rivets and electrical contacts, the
              company has grown from strength to strength. The journey has been peppered with experiments, evolution,
              rise and recognition.
            </p>
          </div>
          <div className="story-image">
            <ImageWithFallback
              src={assetUrl('images/company-history.jpg')}
              alt="Lakshmi Enterprises company brochure"
            />
            <span>Established<br /><strong>2014</strong></span>
          </div>
        </div>
      </section>

      <section className="section mission-section">
        <div className="container mission-grid">
          <article>
            <Target />
            <span>Our mission</span>
            <h2>Support customer-specific requirements with dependable manufacturing expertise.</h2>
          </article>
          <article>
            <Award />
            <span>Our vision</span>
            <h2>Grow through quality, precision and continuous evolution.</h2>
          </article>
        </div>
      </section>

      <section className="section ceo-section">
        <div className="container ceo-grid">
          <div>
            <span className="eyebrow">Leadership</span>
            <h2>Ravindra Singh Rathore</h2>
            <p>Chief Executive Officer, Lakshmi Enterprises</p>
          </div>
          <Link className="button button-primary" to="/contact">
            Discuss a requirement <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
