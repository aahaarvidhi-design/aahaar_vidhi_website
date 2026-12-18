
import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import '../styles/Curriculum.css'

const registrationUrl = 'https://forms.gle/EaR8pg8igj1fskiTA'

const days = [
  {
    day: 'Day 1',
    title: 'Introduction to Ayurvedic Food Thinking',
    description:
      'Understanding food beyond taste — the foundation of Ayurvedic cuisine.',
  },
  {
    day: 'Day 2',
    title: 'Understanding the Individual (Prakriti)',
    description:
      'Why people respond differently to food and how individual constitution influences dietary choices.',
  },
  {
    day: 'Day 3',
    title: 'Taste & Food Basics (Rasa)',
    description:
      'How the six tastes influence the body and contribute to a balanced approach to food.',
  },
  {
    day: 'Day 4',
    title: 'Cooking Awareness & Food Behavior',
    description:
      'Understanding what happens when food is cooked and how preparation influences food qualities.',
  },
  {
    day: 'Day 5',
    title: 'Time, Seasonal Influence & Eating Awareness',
    description:
      'Understanding daily routines, seasonal changes and mindful eating practices.',
  },
]

export default function Curriculum() {
  const [activeDay, setActiveDay] = useState(0)

  const selectedDay = days[activeDay]

  return (
    <main className="curriculum-page">
      <section className="curriculum-intro">
        <p className="curriculum-eyebrow">Detailed Program</p>
        <h1>Day-Wise Curriculum</h1>
        <p>
          A step-by-step 5-day journey into the heart of Ayurvedic
          culinary wisdom.
        </p>
      </section>

      <section className="curriculum-content">
        <div className="curriculum-tabs" role="tablist" aria-label="Workshop days">
          {days.map((day, index) => (
            <button
              key={day.day}
              type="button"
              role="tab"
              aria-selected={activeDay === index}
              className={activeDay === index ? 'active' : ''}
              onClick={() => setActiveDay(index)}
            >
              {day.day}
            </button>
          ))}
        </div>

        <div className="curriculum-card" role="tabpanel">
          <div className="curriculum-day-badge">
            {selectedDay.day}
          </div>

          <div className="curriculum-day-details">
            <h2>{selectedDay.title}</h2>
            <p>{selectedDay.description}</p>
          </div>
        </div>

        <div className="curriculum-register">
          <a
            href={registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now <ExternalLink size={15} />
          </a>
        </div>
      </section>
    </main>
  )
}
