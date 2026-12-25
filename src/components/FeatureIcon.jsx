export default function FeatureIcon({ icon: Icon, title, text }) {
  return (
    <article className="feature-card">
      <div><Icon /></div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}
