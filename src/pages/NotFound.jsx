import { Link } from 'react-router-dom'
import { HeartCrack } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <HeartCrack size={56} className="text-primary-300 mb-5" />
      <h1 className="text-3xl font-display font-bold text-ink mb-2">Page Not Found</h1>
      <p className="text-ink/60 mb-8">The page you're looking for doesn't exist.</p>
      <Link to="/" className="btn-gradient">Back to Home</Link>
    </div>
  )
}
