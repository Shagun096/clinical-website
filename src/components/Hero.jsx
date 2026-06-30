import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarPlus, PhoneCall, ShieldCheck, Star } from 'lucide-react'
import { clinicInfo } from '../data/clinicInfo'
import { featuredDoctor } from '../data/doctors'
import DoctorAvatar from './DoctorAvatar'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-soft">
      {/* decorative blobs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary-100/60 blur-3xl" />
      <div className="absolute -bottom-32 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-secondary-100/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="section-eyebrow mb-6 inline-flex">
            <ShieldCheck size={14} /> Trusted Obstetrics & Gynaecology Care
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-[4rem] font-bold text-ink leading-[1.05] tracking-tight mb-6">
            Compassionate Women's Healthcare{' '}
            <span className="bg-gradient-brand bg-clip-text text-transparent">for Every Stage of Life</span>
          </h1>
          <p className="text-ink/60 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
            Led by Dr. Neetu Gupta and our team of specialists, Neetu's Lab offers personalized pregnancy
            care, fertility treatment, and gynecological expertise — delivered with warmth, precision, and
            over a decade of trusted experience.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link to="/appointment" className="btn-gradient text-base px-8 py-4">
              <CalendarPlus size={20} />
              Book an Appointment
            </Link>
            <a href={`tel:+91${clinicInfo.phones.appointment}`} className="btn-outline text-base px-8 py-4">
              <PhoneCall size={20} />
              Call Now
            </a>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex -space-x-3">
              {['A', 'P', 'R', 'S'].map((letter, i) => (
                <span
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-brand text-white text-xs font-bold flex items-center justify-center border-2 border-white shadow-soft"
                >
                  {letter}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-accent-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="text-sm text-ink/60 font-medium">8,000+ women trust Neetu's Lab</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          {/* <div className="relative rounded-4xl shadow-2xl border-8 border-white bg-gradient-soft animate-float overflow-hidden">
            <DoctorAvatar
              doctor={featuredDoctor}
              priority
              className="w-full h-[420px] sm:h-[520px] lg:h-[600px] max-h-[650px] p-6 sm:p-8 bg-gradient-soft"
            />
          </div> */}
          <div className="relative rounded-4xl shadow-2xl border-8 border-white bg-gradient-soft animate-float overflow-hidden">
            <DoctorAvatar
              doctor={featuredDoctor}
              priority
              className="w-full h-[420px] sm:h-[520px] lg:h-[600px] max-h-[650px] rounded-3xl bg-white p-4 shadow-xl"
            />
          </div>

          <div className="absolute -bottom-8 -left-8 card glass p-5 w-56 hidden sm:block">
            <p className="text-3xl font-display font-bold text-primary">10+</p>
            <p className="text-sm text-ink/60 font-medium">Years of dedicated women's healthcare experience</p>
          </div>

          <div className="absolute -top-6 -right-6 card p-4 w-44 hidden sm:flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center shrink-0">
              <ShieldCheck size={20} />
            </span>
            <p className="text-xs font-semibold text-ink/70 leading-tight">Certified OBGYN Specialist</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
