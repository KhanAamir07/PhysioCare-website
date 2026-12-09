import { ArrowRight, Check, Eye, HeartHandshake, Target, Activity, Dumbbell, Waves, Accessibility, ShieldCheck, ClipboardCheck, CalendarCheck, TrendingUp, HeartPulse } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import TherapistCard from '../components/TherapistCard'
import AppointmentCTA from '../components/AppointmentCTA'
import { therapists } from '../data/therapists'

const expertise = [
  ['Orthopedic rehabilitation', 'Support for joint, muscle and movement-related concerns.', BoneIcon],
  ['Sports rehabilitation', 'Progressive exercise and movement support for active lifestyles.', Activity],
  ['Neurological physiotherapy', 'Functional movement, balance and coordination-focused care.', Accessibility],
  ['Post-operative recovery', 'Guided rehabilitation following surgery, based on clinical advice.', ShieldCheck],
  ['Pain management', 'A considered approach to understanding and managing persistent discomfort.', HeartPulse],
  ['Mobility improvement', 'Building strength, balance and confidence for everyday tasks.', TrendingUp]
]
function BoneIcon(props) { return <Dumbbell {...props} /> }
const methods = [
  ['Manual therapy', 'Hands-on techniques may be used when appropriate, alongside active rehabilitation.'],
  ['Therapeutic exercise', 'Purposeful exercises to develop strength, flexibility, control and endurance.'],
  ['Electrotherapy', 'Modalities may be considered as an adjunct following individual assessment.'],
  ['Strength & conditioning', 'Progressive strengthening to support functional and activity-specific goals.'],
  ['Mobility training', 'Movement practice to support range, balance, coordination and confidence.'],
  ['Functional rehabilitation', 'Practising meaningful daily movements in a safe, progressive way.']
]
const journey = [
  ['Initial consultation', 'We listen to your concerns, history and goals.'],
  ['Physical assessment', 'Your movement and function are assessed to understand your needs.'],
  ['Personalized plan', 'We discuss a practical plan and agree on goals together.'],
  ['Therapy sessions', 'You work through guided treatment and exercises at a suitable pace.'],
  ['Progress review', 'We review how things are going and adapt the plan where needed.'],
  ['Recovery & follow-up', 'You receive guidance for continuing your progress beyond sessions.']
]

export default function About() {
  return (
    <>
      <section className="page-hero about-hero"><div className="container page-hero-inner"><div><span className="eyebrow eyebrow-light">A LITTLE ABOUT US</span><h1>Helping you move better,<br /><em>live healthier.</em></h1><p>Professional guidance. Personal goals. A more confident relationship with movement.</p><div className="breadcrumb"><Link to="/">Home</Link><span>/</span><strong>About us</strong></div></div><div className="page-hero-image"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85" alt="Bright, welcoming physiotherapy treatment environment" /></div></div></section>
      <section className="section about-story"><div className="container about-story-grid"><div className="about-story-image"><img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=85" alt="Physiotherapy professional helping a patient with an exercise" loading="lazy" /><div className="story-tag">MOVEMENT WITH MEANING</div></div><div className="about-story-copy"><span className="eyebrow">OUR STORY & APPROACH</span><h2>Helping people get back to what makes life <em>feel like life.</em></h2><p className="lead">PhysioCare is built around a simple belief: rehabilitation should feel personal, practical and empowering.</p><p>We aim to create a space where people feel heard, understand their options and take an active role in their care. From the first conversation to each progress review, our focus is on meaningful goals and thoughtful guidance.</p><p>Our clinic story, founding year, accreditations and service history should be updated with the organization's verified details before this website goes live.</p><ul className="check-list"><li><Check size={17} /> Respectful, person-centred communication</li><li><Check size={17} /> Individual assessment and shared goals</li><li><Check size={17} /> Practical education and active participation</li></ul></div></div></section>
      <section className="mission-section"><div className="container mission-grid"><article className="mission-card"><span><Target size={25} /></span><small>OUR MISSION</small><h2>Care that helps you move forward.</h2><p>To provide personalized, high-quality physiotherapy and rehabilitation services.</p></article><article className="mission-card mission-card-dark"><span><Eye size={25} /></span><small>OUR VISION</small><h2>A healthier, more mobile community.</h2><p>To help individuals achieve better mobility, independence, and quality of life.</p></article></div></section>
      <section className="section expertise-section"><div className="container"><SectionHeading eyebrow="WHAT WE FOCUS ON" title="Expertise for different needs" description="Our service areas cover a range of rehabilitation goals. The right approach depends on an individual assessment and, where appropriate, coordination with your healthcare team." /><div className="expertise-grid">{expertise.map(([title, text, Icon]) => <article className="expertise-card" key={title}><span><Icon size={23} /></span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section methods-section"><div className="container methods-grid"><div className="methods-copy"><span className="eyebrow">HOW WE WORK</span><h2>Movement, education<br />and <em>meaningful care.</em></h2><p>Physiotherapy is not one-size-fits-all. Our treatment methods are selected according to your assessment, goals, preferences and clinical suitability.</p><img src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85" alt="Exercise equipment in a rehabilitation and fitness space" loading="lazy" /></div><div className="methods-list">{methods.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div></div></section>
      <section className="section about-team-section"><div className="container"><SectionHeading eyebrow="THE PEOPLE BEHIND THE CARE" title="Meet our physiotherapists" description="Our sample team profiles illustrate how professional qualifications and areas of focus can be presented." /><div className="team-grid">{therapists.map(person => <TherapistCard key={person.name} person={person} />)}</div><p className="sample-disclaimer">All team names, qualifications and experience shown are fictional placeholders. Replace with verified staff details before publication.</p></div></section>
      <section className="section care-journey-section"><div className="container"><SectionHeading eyebrow="YOUR CARE JOURNEY" title="A clear path, taken together" description="We aim to make each stage understandable, collaborative and focused on your goals." /><div className="journey-grid">{journey.map(([title, text], i) => <article className="journey-item" key={title}><span className="journey-number">{String(i + 1).padStart(2, '0')}</span><div className="journey-icon">{[HeartHandshake, ClipboardCheck, Target, Dumbbell, TrendingUp, CalendarCheck].map((Icon, idx) => idx === i ? <Icon key={title} size={21} /> : null)}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
      <section className="section patient-care"><div className="container patient-care-inner"><div><span className="eyebrow">PATIENT CARE & FACILITIES</span><h2>A welcoming space for <em>every step.</em></h2><p>We aim to offer a comfortable environment where you can focus on your care. Facility details, equipment lists, accessibility features and opening hours should be confirmed against the actual clinic before publication.</p><Link to="/contact" className="btn btn-outline">Ask us a question <ArrowRight size={17} /></Link></div><img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1100&q=85" alt="Clean and bright healthcare clinic interior" loading="lazy" /></div></section>
      <AppointmentCTA />
    </>
  )
}
