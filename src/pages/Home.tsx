
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Users,
  ChefHat,
  Leaf,
  Award,
  MapPin,
  ExternalLink,
} from 'lucide-react'
import '../styles/Home.css'

const registrationUrl = 'https://forms.gle/EaR8pg8igj1fskiTA'

const curriculum = [
  {
    title: 'Introduction to Ayurvedic Food Thinking',
    description: 'Understanding food beyond taste.',
  },
  {
    title: 'Understanding the Individual (Prakriti)',
    description: 'Why people respond differently to food.',
  },
  {
    title: 'Taste & Food Basics (Rasa)',
    description: 'How taste influences the body.',
  },
  {
    title: 'Cooking Awareness & Food Behavior',
    description: 'What happens when food is cooked.',
  },
  {
    title: 'Time, Seasonal Influence & Eating Awareness',
    description: 'Structuring food in daily life.',
  },
]

const features = [
  {
    icon: ChefHat,
    title: 'Hands-on Practice',
    description:
      'Concept + demonstration in the morning, practical cooking in the afternoon.',
  },
  {
    icon: Leaf,
    title: 'Rooted in Tradition',
    description:
      'Learn the timeless principles of Ayurveda applied to everyday cooking.',
  },
  {
    icon: Award,
    title: 'Recognized Certificate',
    description:
      "Earn the title 'Aahaar Vidhi – Prakriti-Aware Chef (Level 1)'.",
  },
]

const testimonials = [
  {
    quote:
      "The workshop completely changed my perspective on spices. I now understand the 'why' behind every ingredient.",
    name: 'Anita Rao',
    role: 'Home Chef',
  },
  {
    quote:
      'Aahaar Vidhi bridges the gap between traditional wisdom and modern culinary practices beautifully.',
    name: 'Chef Vikram',
    role: 'Culinary Educator',
  },
  {
    quote:
      'A truly immersive experience. The venue was serene and the learning was life-changing.',
    name: 'Meera Nair',
    role: 'Wellness Enthusiast',
  },
]

export default function Home() {
  return (
    <div className="home-page">

      {/* Hero */}    
      <section className="home-hero">
        <img
          src="/assets/hero-spices-Dz1xZumn.jpg"
          alt="Traditional Indian spices and ingredients"
          className="home-hero-image"
        />

        <div className="home-hero-overlay" />

        <div className="home-container home-hero-content">
          <div className="home-hero-inner">
            <span className="home-hero-label">
              ✨ Foundation Level (Level 1)
            </span>

            <h1>
              Aahaar Vidhi
              <span>Culinary Workshop</span>
            </h1>

            <p>
              Understanding Ayurvedic Cooking — a 5-day hands-on journey
              through Agni, Prakriti, Rasa and Kala.
            </p>

            <div className="home-hero-actions">
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="home-button home-button-primary"
              >
                Register Now <ExternalLink size={16} />
              </a>

              <Link
                to="/workshop"
                className="home-button home-button-outline"
              >
                Explore Workshop
              </Link>

              <a
                href="https://script.google.com/macros/s/AKfycbynWwlLkwhQQC50UBcyuoe-hFd6wMwtaK9cW4pWHAQGCXGN1VhRO6HaoOlEhNL7mCBw/exec"
                target="_blank"
                rel="noopener noreferrer"
                className="home-button home-button-outline"
              >
                Verify Certificate <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>


      {/* Workshop details */}
      <section className="home-details">
        <div className="home-container home-details-grid">
          <div className="home-detail-item">
            <CalendarDays />
            <h3>14–18 July 2026</h3>
            <p>5-day workshop</p>
          </div>

          <div className="home-detail-item">
            <Clock />
            <h3>10 AM–1 PM</h3>
            <p>Morning session</p>
          </div>

          <div className="home-detail-item">
            <Clock />
            <h3>2 PM–4 PM</h3>
            <p>Afternoon session</p>
          </div>

          <div className="home-detail-item">
            <Users />
            <h3>20–25 Participants</h3>
            <p>Small batch size</p>
          </div>
        </div>
      </section>

      {/* Workshop glimpse */}
      <section className="home-glimpse home-section">
        <div className="home-container">
          <div className="home-section-heading">
            <span>Experience the workshop</span>
            <h2>A Glimpse of the Workshop</h2>
            <p>
              Discover a space to learn, explore and experience the principles
              of Ayurvedic cooking through hands-on practice.
            </p>
          </div>

          <div className="home-gallery">
            <img
              src="/venue_exterior.png"
              alt="Workshop venue exterior"
            />

            <img
              src="/venue_interior.png"
              alt="Workshop venue interior"
            />
          </div>
        </div>
      </section>

      {/* Program overview */}
      <section className="home-overview home-section">
        <div className="home-container">
          <div className="home-section-heading">
            <h2>Program Overview</h2>
            <p>
              A 5-day hands-on workshop on Ayurvedic cooking covering
              Digestion (Agni), Constitution (Prakriti), Taste (Rasa),
              and Timing (Kala). No prior Ayurveda knowledge required.
            </p>
          </div>

          <div className="home-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon

              return (
                <article className="home-feature-card" key={feature.title}>
                  <Icon className="home-feature-icon" />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Day-wise themes */}
      <section className="home-curriculum home-section">
        <div className="home-container">
          <div className="home-section-heading">
            <h2>Day-Wise Themes</h2>
          </div>

          <div className="home-day-list">
            {curriculum.map((item, index) => (
              <article className="home-day-card" key={item.title}>
                <span
                  className={`home-day-number ${
                    index >= 3 ? 'home-day-orange' : ''
                  }`}
                >
                  Day {index + 1}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="home-curriculum-link">
            <Link to="/curriculum">
              View Full Curriculum <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="home-testimonials home-section">
        <div className="home-container">
          <div className="home-section-heading">
            <h2>What Our Participants Say</h2>
          </div>

          <div className="home-testimonial-grid">
            {testimonials.map((item) => (
              <article className="home-testimonial-card" key={item.name}>
                <p className="home-testimonial-quote">
                  "{item.quote}"
                </p>

                <div className="home-testimonial-author">
                  <h3>{item.name}</h3>
                  <span>{item.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="home-cta-section">
        <div className="home-container">
          <div className="home-cta">
            <MapPin className="home-cta-icon" />

            <h2>Reserve Your Seat</h2>

            <p>
              Workshop venue: <strong>Anahad</strong>, Vikarabad — 50km
              from Hyderabad. Limited to 25 participants.
            </p>

            <div className="home-cta-actions">
              <a
                href={registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="home-cta-register"
              >
                Register Now <ExternalLink size={15} />
              </a>

              <Link to="/contact" className="home-cta-contact">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
