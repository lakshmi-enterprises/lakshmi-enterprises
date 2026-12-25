import { useState } from 'react'
import { Send } from 'lucide-react'

const initialForm = { name: '', phone: '', email: '', product: '', message: '' }

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  const updateField = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Enter your name.'
    if (!form.phone.trim()) next.phone = 'Enter your phone number.'
    if (!form.email.trim()) next.email = 'Enter your email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (!form.product) next.product = 'Select a product.'
    if (!form.message.trim()) next.message = 'Describe your requirement.'
    return next
  }

  const submit = (event) => {
    event.preventDefault()
    const next = validate()
    if (Object.keys(next).length) {
      setErrors(next)
      setStatus('')
      return
    }

    const subject = encodeURIComponent(`Product enquiry: ${form.product}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nProduct: ${form.product}\n\nRequirement:\n${form.message}`,
    )
    setStatus('Your email application is opening with the enquiry prepared.')
    window.location.href = `mailto:enterpriseslaxmi239@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="contact-form-heading">
        <span>Product enquiry</span>
        <h2>Tell us what you need.</h2>
      </div>
      <div className="form-grid">
        <label>
          <span>Name *</span>
          <input name="name" value={form.name} onChange={updateField} aria-invalid={!!errors.name} />
          {errors.name && <small>{errors.name}</small>}
        </label>
        <label>
          <span>Phone *</span>
          <input name="phone" value={form.phone} onChange={updateField} aria-invalid={!!errors.phone} />
          {errors.phone && <small>{errors.phone}</small>}
        </label>
        <label>
          <span>Email *</span>
          <input name="email" type="email" value={form.email} onChange={updateField} aria-invalid={!!errors.email} />
          {errors.email && <small>{errors.email}</small>}
        </label>
        <label>
          <span>Product *</span>
          <select name="product" value={form.product} onChange={updateField} aria-invalid={!!errors.product}>
            <option value="">Select a product</option>
            <option>Bimetal Rivets</option>
            <option>Tri-Metal Rivets</option>
            <option>Copper Rivets</option>
            <option>Electrical Contact Rivets</option>
            <option>Flat Head Contacts</option>
            <option>Radius Head Contacts</option>
            <option>Spherical Head Contacts</option>
            <option>Conical Head Contacts</option>
            <option>Customer-specific requirement</option>
          </select>
          {errors.product && <small>{errors.product}</small>}
        </label>
      </div>
      <label>
        <span>Requirement *</span>
        <textarea
          name="message"
          rows="5"
          value={form.message}
          onChange={updateField}
          placeholder="Share required material, dimensions and quantity."
          aria-invalid={!!errors.message}
        />
        {errors.message && <small>{errors.message}</small>}
      </label>
      <button className="button button-primary" type="submit">
        Prepare email enquiry <Send size={18} />
      </button>
      <p className="form-note">The form validates details and prepares an email. It does not transmit or store data.</p>
      {status && <p className="form-status" role="status">{status}</p>}
    </form>
  )
}
