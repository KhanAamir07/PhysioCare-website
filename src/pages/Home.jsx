import { ArrowRight, Check, Sparkles, Heart, Target, ClipboardCheck, Dumbbell, ShieldCheck, Users, Activity, Sun, Accessibility } from 'lucide-react'
import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import TherapistCard from '../components/TherapistCard'
import TestimonialCard from '../components/TestimonialCard'
import AppointmentCTA from '../components/AppointmentCTA'
import { services } from '../data/services'
import { therapists } from '../data/therapists'
import { testimonials } from '../data/testimonials'

const approach = [
  { icon: Target, title: 'Personalized plans', text: 'Care plans shaped around your assessment, goals and day-to-day needs.' },
  { icon: Sparkles, title: 'Thoughtful techniques', text: 'A considered mix of movement, education and hands-on care when appropriate.' },
  { icon: Users, title: 'One-to-one attention', text: 'Time to ask questions, understand your plan and feel supported.' },
  { icon: ClipboardCheck, title: 'Progress tracking', text: 'Regular check-ins to review progress and adjust your next steps.' }
]
const reasons = [
  ['Experienced team', 'Guidance from qualified professionals with a patient-first approach.'],
  ['Care that is personal', 'Treatment goals are discussed with you, not simply handed to you.'],
  ['Modern environment', 'A welcoming space designed to support focused rehabilitation.'],
  ['Evidence-informed care', 'Treatment choices are guided by assessment and current best practice.'],
  ['Whole-person approach', 'We consider movement, confidence, lifestyle and everyday function.'],
  ['Clear communication', 'You understand what you are doing and why it matters.']
]
const facilities = [
  { title: 'Welcoming therapy rooms', text: 'Private, comfortable spaces for assessment and guided treatment.', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Movement & exercise area', text: 'Room to practise strength, balance and functional movement.', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85' },
  { title: 'Rehabilitation equipment', text: 'Exercise tools selected to support a range of rehabilitation goals.', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1000&q=85' }
]

export default function Home() {
  return (
    <>
      <Hero />
      <section className="section intro-section">
        <div className="container intro-grid">
          <div className="intro-image-wrap"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85" alt="Physiotherapy professional supporting a patient during treatment" loading="lazy" /><div className="image-caption"><span><Heart size={18} /></span><div><strong>People first, always</strong><small>Care shaped around your life</small></div></div></div>
          <div className="intro-copy"><span className="eyebrow">WELCOME TO PHYSIOCARE</span><h2>Movement is more than motion. It's <em>your freedom.</em></h2><p className="lead">At PhysioCare, we believe better movement can make everyday life feel more possible.</p><p>Our approach begins by listening. We take time to understand your concerns, assess how you move and work with you on a practical plan that reflects your needs and goals.</p><ul className="check-list"><li><Check size={17} /> Individual assessment and clear guidance</li><li><Check size={17} /> Collaborative, goal-focused rehabilitation</li><li><Check size={17} /> Support at every stage of your journey</li></ul><Link to="/about" className="btn btn-outline">Discover our approach <ArrowRight size={17} /></Link></div>
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="container"><SectionHeading eyebrow="HOW WE CAN HELP" title="Care for every step of your journey" description="Explore our physiotherapy and rehabilitation services. Your care plan begins with a conversation and an individual assessment." /><div className="services-grid">{services.map((service, i) => <ServiceCard key={service.title} service={service} index={i} />)}</div><div className="section-bottom-link"><Link to="/about" className="text-link">Explore our expertise <ArrowRight size={16} /></Link></div></div>
      </section>

      <section className="section approach-section">
        <div className="container"><div className="approach-heading"><div><span className="eyebrow">THE PHYSIOCARE DIFFERENCE</span><h2>A thoughtful approach.<br /><em>A stronger you.</em></h2></div><p>Good rehabilitation is a partnership. We combine professional guidance with your experience, preferences and goals.</p></div><div className="approach-grid">{approach.map((item, i) => { const Icon = item.icon; return <article className="approach-card" key={item.title}><span className="approach-icon"><Icon size={23} /></span><span className="approach-index">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article> })}</div></div>
      </section>

      <section className="section why-section">
        <div className="container why-grid"><div className="why-visual"><img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85" alt="Person performing a guided strength and mobility exercise" loading="lazy" /><div className="why-badge"><Activity size={21} /><strong>Progress at<br />your own pace</strong></div></div><div className="why-content"><span className="eyebrow">WHY PHYSIOCARE</span><h2>Care that sees the <em>whole you.</em></h2><p>We want you to feel informed, involved and supported throughout your rehabilitation. Here's what you can expect from our approach.</p><div className="reasons-grid">{reasons.map(([title, text], i) => <div className="reason-item" key={title}><span>{String(i + 1).padStart(2, '0')}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></div></div>
      </section>

      <section className="section team-section">
        <div className="container"><SectionHeading eyebrow="PEOPLE WHO CARE" title="Meet your care team" description="Get to know the professionals who help make your rehabilitation journey more personal. Profiles below are illustrative placeholders." /><div className="team-grid">{therapists.map(person => <TherapistCard key={person.name} person={person} />)}</div><p className="sample-disclaimer">Demonstration profiles only. Replace names, qualifications, experience and photographs with verified clinic information before publishing.</p></div>
      </section>

      <section className="section facilities-section">
        <div className="container"><SectionHeading eyebrow="SPACE TO MOVE FORWARD" title="A space designed for progress" description="A calm, welcoming environment can help you focus on what matters: moving with greater confidence." /><div className="facilities-grid">{facilities.map((item, i) => <article className={`facility-card facility-${i + 1}`} key={item.title}><img src={item.image} alt={item.title} loading="lazy" /><div className="facility-overlay"><span>0{i + 1} / FACILITY</span><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div><div className="facility-footnote"><Sun size={17} /> Comfortable spaces, thoughtful details and a welcoming team.</div></div>
      </section>

      <section className="section testimonials-section">
        <div className="container"><SectionHeading eyebrow="KIND WORDS" title="Stories that keep us moving" description="Every person's experience is different. These sample testimonials demonstrate how patient feedback may be presented." /><div className="testimonials-grid">{testimonials.map(item => <TestimonialCard key={item.name} item={item} />)}</div><p className="sample-disclaimer">Sample testimonials for layout demonstration only. Replace with genuine, permissioned patient reviews.</p></div>
      </section>
      <AppointmentCTA />
    </>
  )
}
