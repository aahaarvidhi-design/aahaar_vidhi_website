
import { CircleCheck, ExternalLink } from 'lucide-react'
import '../styles/Register.css'

const registrationUrl = 'https://forms.gle/EaR8pg8igj1fskiTA'

const benefits = [
  '5 days of hands-on Ayurvedic culinary training',
  'Daily concept + practical demonstration sessions',
  'Certificate: Aahaar Vidhi – Prakriti-Aware Chef (Level 1)',
  'Eligibility for the Advanced Level (Level 2)',
  'Small batch — personalised attention',
]

export default function Register() {
  return (
    <main className="register-page">
      <section className="register-intro">
        <h1>Reserve Your Seat</h1>
        <p>
          Limited to 20–25 participants. Fill out the registration
          form to book your spot for the Foundation Level workshop.
        </p>
      </section>

      <section className="register-card">
        <h2>What you’ll get</h2>

        <ul className="register-benefits">
          {benefits.map((benefit) => (
            <li key={benefit}>
              <CircleCheck />
              <span>{benefit}</span>
            </li>
          ))}
        </ul>

        <div className="register-form-box">
          <p>
            Registration is handled through our official Google Form.
          </p>

          <a
            href={registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open Registration Form
            <ExternalLink size={15} />
          </a>

          <a
            className="register-url"
            href={registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            https://forms.gle/EaR8pg8igj1fskiTA <ExternalLink size={11} />
          </a>
        </div>
      </section>
    </main>
  )
}
