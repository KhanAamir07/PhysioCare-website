import { ArrowUpRight, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AppointmentCTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div className="cta-symbol"><HeartHandshake size={31} /></div>
        <div className="cta-copy"><span className="eyebrow eyebrow-light">YOUR NEXT CHAPTER STARTS HERE</span><h2>Your journey to better health starts here.</h2><p>Tell us what you would like to work towards. We'll help you take the next step.</p></div>
        <Link to="/contact" className="btn btn-white">Book your appointment <ArrowUpRight size={17} /></Link>
        <div className="cta-decoration" />
      </div>
    </section>
  )
}
