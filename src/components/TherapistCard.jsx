import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function TherapistCard({ person }) {
  return (
    <article className="therapist-card">
      <div className="therapist-image"><img src={person.image} alt={`${person.name}, physiotherapist`} loading="lazy" /></div>
      <div className="therapist-info">
        <div className="therapist-topline"><span>{person.experience} experience</span><ArrowUpRight size={17} /></div>
        <h3>{person.name}</h3>
        <p className="therapist-qualification">{person.qualification}</p>
        <p className="therapist-specialty">{person.specialty}</p>
        <p className="therapist-bio">{person.bio}</p>
        <Link to="/contact" className="text-link">Book a consultation <ArrowUpRight size={15} /></Link>
      </div>
    </article>
  )
}
