
import {
  MapPin,
  Trees,
  Sparkles,
  Car,
  ExternalLink,
} from 'lucide-react'

import '../styles/Venue.css'

const registrationUrl = 'https://forms.gle/EaR8pg8igj1fskiTA'

const features = [
  {
    icon: Trees,
    title: 'Natural Surroundings',
    description:
      'A peaceful, green setting that supports focused learning and reflection.',
  },
  {
    icon: Sparkles,
    title: 'Purpose-built Space',
    description:
      'Demonstration and hands-on cooking facilities for a small batch.',
  },
  {
    icon: Car,
    title: 'Easy to Reach',
    description:
      'About 50 km from Hyderabad, accessible by car within ~1.5 hours.',
  },
]

export default function Venue() {
  return (
    <main className="venue-page">
      {/* Introduction */}
      <section className="venue-intro">
        <p className="venue-eyebrow">
          <MapPin size={15} />
          Workshop Venue
        </p>

        <h1>Anahad</h1>

        <p>
          Vikarabad — 50 km from Hyderabad. A serene retreat designed
          for immersive learning, surrounded by nature.
        </p>
      </section>

      {/* Venue photographs */}
      <section className="venue-gallery">
        <img
          src="/venue_exterior.png"
          alt="Anahad venue surrounded by greenery"
        />

        <img
          src="/venue_interior.png"
          alt="Workshop cooking and learning space"
        />
      </section>

      {/* Venue features */}
      <section className="venue-features">
        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <article className="venue-feature-card" key={feature.title}>
              <Icon />

              <h2>{feature.title}</h2>

              <p>{feature.description}</p>
            </article>
          )
        })}
      </section>

      {/* Location map */}
      <section className="venue-map">
        <iframe
          title="Map showing Vikarabad, Telangana"
          src="https://www.google.com/maps?q=Vikarabad,Telangana,India&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      {/* Registration */}
      <div className="venue-register">
        <a
          href={registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Register Now
          <ExternalLink size={15} />
        </a>
      </div>
    </main>
  )
}
