
import { useState, type FormEvent } from 'react'
import {
  Mail,
  Phone,
  Globe,
  MapPin,
} from 'lucide-react'

import emailjs from '@emailjs/browser'
import '../styles/Contact.css'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const contactDetails = [
  {
    icon: Mail,
    title: 'Email',
    value: 'info@aahaarvidhi.com',
    href: 'mailto:info@aahaarvidhi.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+91 95608 39287',
    href: 'tel:+919560839287',
  },
  {
    icon: Globe,
    title: 'Website',
    value: 'aahaarvidhi.com',
    href: 'https://aahaarvidhi.com',
  },
  {
    icon: MapPin,
    title: 'Venue',
    value: 'Anahad, Vikarabad — 50km from Hyderabad',
  },
]

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('')

    const name = form.name.trim()
    const email = form.email.trim()
    const phone = form.phone.trim()
    const message = form.message.trim()

    if (!name || name.length > 100) {
      setStatus('Please enter a valid name (maximum 100 characters).')
      return
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 255
    ) {
      setStatus('Please enter a valid email address.')
      return
    }

    if (phone.length > 30) {
      setStatus('Phone number must be 30 characters or fewer.')
      return
    }

    if (message.length < 5 || message.length > 2000) {
      setStatus('Message must be between 5 and 2000 characters.')
      return
    }

    setLoading(true)

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          user_name: name,
          user_email: email,
          user_phone: phone || 'Not provided',
          message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )

      setStatus("Message sent! We'll get back to you soon.")
      setForm(initialForm)
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus(
        'Could not send message. Please try again or email us directly.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="contact-page">
      <section className="contact-intro">
        <h1>Get in Touch</h1>
        <p>
          Questions about the workshop? Send us a message and we'll
          respond shortly.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-details">
          {contactDetails.map((detail) => {
            const Icon = detail.icon

            return (
              <article className="contact-detail-card" key={detail.title}>
                <div className="contact-icon">
                  <Icon />
                </div>

                <div>
                  <p>{detail.title}</p>

                  {detail.href ? (
                    <a href={detail.href}>{detail.value}</a>
                  ) : (
                    <strong>{detail.value}</strong>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <section className="contact-form-card">
          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label>
                Name *
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </label>

              <label>
                Email *
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  maxLength={255}
                  required
                />
              </label>
            </div>

            <label>
              Phone (optional)
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                maxLength={30}
              />
            </label>

            <label>
              Message *
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                minLength={5}
                maxLength={2000}
                rows={4}
                required
              />
            </label>

            <button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

            <p className="contact-note">
              Your message will be delivered to{' '}
              <strong>info@aahaarvidhi.com</strong>.
            </p>
          </form>
        </section>
      </section>
    </main>
  )
}
