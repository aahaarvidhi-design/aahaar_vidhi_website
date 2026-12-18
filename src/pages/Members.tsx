
import '../styles/Members.css'

const members = [
  {
    name: 'Dr. Sandeep Shah',
    role: 'Workshop Lead',
    image: '/sandeep.jpeg',
    description:
      'Guiding participants with conceptual clarity and decades of practical insight into Ayurvedic food principles.',
  },
  {
    name: 'Dr. Nidhi Gupta',
    role: 'Workshop Lead',
    image: '/nidhi.jpeg',
    description:
      'Bridges traditional Ayurveda with everyday culinary practice, helping students apply Prakriti-aware cooking with confidence.',
  },
]

export default function Members() {
  return (
    <main className="members-page">
      <section className="members-intro">
        <p className="members-eyebrow">Program Led By</p>

        <h1>Our Members</h1>

        <p>
          Guiding you with conceptual clarity and practical insights —
          rooted in tradition, refined for modern kitchens.
        </p>
      </section>

      <section className="members-grid">
        {members.map((member) => (
          <article className="member-card" key={member.name}>
            <img
              className="member-photo"
              src={member.image}
              alt={member.name}
            />

            <h2>{member.name}</h2>

            <p className="member-role">{member.role}</p>

            <p className="member-description">
              {member.description}
            </p>
          </article>
        ))}
      </section>
    </main>
  )
}
