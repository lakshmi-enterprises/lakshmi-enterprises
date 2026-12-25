import { Printer } from 'lucide-react'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import { specifications } from '../data/specifications'
import { assetUrl } from '../utils/assetUrl'

export default function SpecificationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Product specifications"
        title="Standard bi-metal rivet dimensions."
        text="Dimensions reproduced from the original company brochure. All measurements are in millimetres."
        compact
      />
      <section className="section specification-page">
        <div className="container">
          <div className="tolerance-panel">
            <strong>Tolerance</strong>
            <span>Head dia. (HD): +0.05 up to 4.0; for &gt; 4.0, +0.1</span>
            <span>Head thickness (HT): +0.05</span>
            <span>Shank dia. (SD): -0.05</span>
            <span>Shank length (SL): +0.01</span>
          </div>
          <div className="table-wrap" role="region" aria-label="Standard bi-metal rivet dimensions" tabIndex="0">
            <table>
              <thead>
                <tr>
                  <th>Contact reference number</th>
                  <th>Head dia. (HD)</th>
                  <th>Head thickness (HT)</th>
                  <th>Shank dia. (SD)</th>
                  <th>Shank length (SL)</th>
                  <th>Layer thickness (CT)</th>
                  <th>Radius (R)</th>
                </tr>
              </thead>
              <tbody>
                {specifications.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, index) => (
                      <td
                        key={`${row[0]}-${index}`}
                        data-label={[
                          'Reference',
                          'Head dia. (HD)',
                          'Head thickness (HT)',
                          'Shank dia. (SD)',
                          'Shank length (SL)',
                          'Layer thickness (CT)',
                          'Radius (R)',
                        ][index]}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="specification-note">
            <h3>Ordering information</h3>
            <p>
              When ordering, indicate the contact reference number, choice of flat/radius head, choice of contact
              material and contact dimensions if different from those indicated above.
            </p>
          </div>
          <section className="shapes-dimensions-section" aria-label="Shapes and dimensions details">
            <div className="shape-details-heading">
              <SectionHeading
                eyebrow="Contact head shapes"
                title="Shapes and dimensions."
                text="The supplied reference image shows the four available contact head shapes and their sectional dimensions."
              />
              <button className="button button-outline print-details-button" type="button" onClick={() => window.print()}>
                <Printer size={18} />
                Print details
              </button>
            </div>
            <div className="shapes-reference">
              <img
                src={assetUrl('images/shapes-and-dimensions.png')}
                alt="Shapes and dimensions reference showing Flat, Radius, Spherical and Conical head sectional drawings"
              />
            </div>
            <div className="shape-name-list" aria-label="Available contact head shapes">
              <span>Flat Head</span>
              <span>Radius Head</span>
              <span>Spherical Head</span>
              <span>Conical Head</span>
            </div>
            <div className="dimension-grid">
              <article>
                <strong>Ø1</strong>
                <h3>Head diameter</h3>
                <p>The overall diameter of the contact head.</p>
              </article>
              <article>
                <strong>Ø2</strong>
                <h3>Shank diameter</h3>
                <p>The diameter of the contact shank.</p>
              </article>
              <article>
                <strong>R</strong>
                <h3>Head radius</h3>
                <p>The radius used to form the contact head profile.</p>
              </article>
              <article>
                <strong>H</strong>
                <h3>Head height</h3>
                <p>The vertical height of the contact head.</p>
              </article>
              <article>
                <strong>h</strong>
                <h3>Shank height</h3>
                <p>The vertical height of the contact shank.</p>
              </article>
            </div>
          </section>
        </div>
      </section>
    </>
  )
}
