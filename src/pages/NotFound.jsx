import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return <section className="not-found container"><span className="eyebrow">404 · PAGE NOT FOUND</span><h1>Looks like this path<br />needs a <em>new direction.</em></h1><p>The page you're looking for may have moved or doesn't exist.</p><Link to="/" className="btn btn-primary"><ArrowLeft size={17} /> Back to home</Link></section>
}
