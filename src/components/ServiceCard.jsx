import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service, index }) {
  const Icon = service.icon
  return (
    <article className="service-card">
      <div className="service-card-top"><span className="service-icon"><Icon size={24} /></span><span className="service-number">0{index + 1}</span></div>
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      <Link to="/contact" className="text-link">Discuss your needs <ArrowUpRight size={16} /></Link>
    </article>
  )
}
