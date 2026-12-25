import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s discuss your requirement."
        text="Share the required product type, material and dimensions when requesting a quotation."
        compact
      />
      <section className="section contact-page-section">
        <div className="container contact-page-grid">
          <div className="contact-page-info">
            <span className="eyebrow">Lakshmi Enterprises</span>
            <h2>Talk to our team.</h2>
            <div className="contact-list">
              <a href="tel:+917715945232">
                <Phone />
                <span><small>Phone</small><strong>+91 7715945232</strong></span>
              </a>
              <a href="mailto:enterpriseslaxmi239@gmail.com">
                <Mail />
                <span><small>Email</small><strong>enterpriseslaxmi239@gmail.com</strong></span>
              </a>
              <div>
                <MapPin />
                <span>
                  <small>Address</small>
                  <strong>B/602, Shree Mahalaxmi Complex, Near East West Public Bridge, Bhayandar East, Maharashtra - 401105, India.</strong>
                </span>
              </div>
            </div>
            <div className="contact-page-actions">
              <a
                className="button button-whatsapp"
                href="https://wa.me/917715945232"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle /> WhatsApp enquiry
              </a>
              <a className="button button-outline" href="tel:+917715945232">
                <Phone /> Direct call
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="map-section" aria-label="Lakshmi Enterprises location">
        <iframe
          title="Lakshmi Enterprises location map"
          src="https://www.google.com/maps?q=B%2F602%2C%20Shree%20Mahalaxmi%20Complex%2C%20Near%20East%20West%20Public%20Bridge%2C%20Bhayandar%20East%2C%20Maharashtra%20401105&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  )
}
