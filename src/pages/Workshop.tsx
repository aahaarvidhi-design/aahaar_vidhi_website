
import {
  CalendarDays,
  Clock,
  Users,
  Award,
  CircleCheck,
} from 'lucide-react'

import '../styles/Workshop.css'

const workshopDetails = [
  { icon: CalendarDays, label: 'Duration', value: '5 Days (Offline)' },
  { icon: CalendarDays, label: 'Dates', value: '14 – 18 July 2026' },
  { icon: Clock, label: 'Sessions', value: '10AM–1PM & 2PM–4PM' },
  { icon: Users, label: 'Batch Size', value: '20 – 25 Participants' },
]

const participants = [
  'Professional Chefs & Cooks',
  'Culinary Educators',
  'Food Entrepreneurs',
  'Wellness Cuisine Enthusiasts',
  'Serious Home Chefs',
]

const certificationBenefits = [
  'Apply basic Ayurvedic concepts in cooking at home',
  'Assist in Prakriti-aware kitchens',
  'Eligible for Advanced Level (Level 2)',
]

export default function Workshop() {
  return (
    <>
      <section className="workshop-intro">
        <div className="workshop-container">
          <div className="workshop-heading">
            <p className="eyebrow">Foundation Level (Level 1)</p>
            <h1>The Workshop</h1>
            <p className="description">
              A 5-day hands-on immersion in Ayurvedic cooking — Agni,
              Prakriti, Rasa & Kala.
            </p>
          </div>

          <div className="workshop-details">
            {workshopDetails.map((detail) => {
              const Icon = detail.icon

              return (
                <div key={detail.label} className="workshop-detail-card">
                  <Icon />
                  <p className="label">{detail.label}</p>
                  <p className="value">{detail.value}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="workshop-attendance">
        <div className="workshop-container workshop-attendance-grid">
          <div>
            <h2>Who Can Attend</h2>
            <p className="workshop-subtitle">
              No prior Ayurveda knowledge required.
            </p>

            <ul className="workshop-participants">
              {participants.map((participant) => (
                <li key={participant}>
                  <CircleCheck />
                  <span>{participant}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Certification</h2>

            <div className="certification-card">
              <Award />

              <p className="title-label">Title Awarded</p>

              <h3>
                “Aahaar Vidhi – Prakriti-Aware Chef (Level 1)”
              </h3>

              <ul>
                {certificationBenefits.map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
