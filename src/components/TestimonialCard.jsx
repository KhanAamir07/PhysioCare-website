import { Quote, Star } from 'lucide-react'

export default function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card">
      <Quote className="quote-mark" size={27} />
      <div className="stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
      <p>“{item.quote}”</p>
      <div className="review-person"><span>{item.name.charAt(0)}</span><div><strong>{item.name}</strong><small>{item.detail} · Sample review</small></div></div>
    </article>
  )
}
