import { UserRound } from 'lucide-react'

/**
 * Renders a doctor's photo fully visible (object-contain) inside a white/light
 * background panel so the full portrait — head to wherever the source photo
 * ends — is always shown, never cropped. The wrapping `className` controls
 * sizing (height/width/rounding) from each call site.
 */
export default function DoctorAvatar({ doctor, className = '', priority = false }) {
  if (doctor.image) {
    return (
      <div className={`bg-white flex items-center justify-center ${className}`}>
        <img
          src={doctor.image}
          alt={doctor.name}
          loading={priority ? 'eager' : 'lazy'}
          className="w-full h-full object-contain object-center"
        />
      </div>
    )
  }
  return (
    <div className={`flex flex-col items-center justify-center gap-3 bg-gradient-soft ${className}`}>
      <span className="w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center shadow-soft">
        <UserRound size={36} className="text-white" />
      </span>
      <span className="text-xs font-semibold text-ink/40 tracking-wide uppercase">Photo Coming Soon</span>
    </div>
  )
}
