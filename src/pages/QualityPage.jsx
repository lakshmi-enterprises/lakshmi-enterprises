import { CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import ImageWithFallback from '../components/ImageWithFallback'
import SectionHeading from '../components/SectionHeading'
import { assetUrl } from '../utils/assetUrl'

const equipment = [
  ['Vernier Calliper', 'Precision measurement'],
  ['Micrometer', 'Fine dimensional measurement'],
  ['Hardness Tester', 'Hardness testing'],
  ['Metallurgical Microscope', 'Material and structure examination'],
  ['Profile Microscope', 'Profile and dimensional inspection'],
]

export default function QualityPage() {
  return (
    <>
      <PageHero
        eyebrow="Quality assurance"
        title="Quality is built into every stage."
        text="The brochure describes a quality-management mechanism and control measures intended to meet contractual, statutory and regulatory requirements."
        image={assetUrl('images/quality-testing.jpg')}
        imageAlt="Focus on quality magnifying glass"
      />
      <section className="section quality-overview">
        <div className="container quality-overview-grid">
          <div>
            <SectionHeading
              eyebrow="Our approach"
              title="Testing for quality, hardness and endurance."
              text="Products are tested using appropriate testing methods, supported by the equipment listed by the company."
            />
            <p>
              The company follows meticulous and stern quality-management mechanisms and control measures to meet
              various contractual, statutory and regulatory requirements for different specific products.
            </p>
          </div>
          <div className="quality-image">
            <ImageWithFallback
              src={assetUrl('images/quality-testing.jpg')}
              alt="Focus on quality"
            />
          </div>
        </div>
      </section>

      <section className="section equipment-section">
        <div className="container">
          <SectionHeading
            eyebrow="Testing equipment"
            title="Quality-testing equipment listed by Lakshmi Enterprises."
            align="center"
          />
          <div className="equipment-grid">
            {equipment.map(([name, description]) => (
              <article key={name}>
                <CheckCircle2 />
                <h3>{name}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
