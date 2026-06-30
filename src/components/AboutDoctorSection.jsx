import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { featuredDoctor as doctor } from '../data/doctors'
import DoctorAvatar from './DoctorAvatar'

export default function AboutDoctorSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative order-2 lg:order-1"
        >
          {/* <div className="rounded-4xl overflow-hidden shadow-2xl border-8 border-primary-50 bg-white h-[360px] sm:h-[420px] lg:h-[480px] max-h-[650px]">
            <DoctorAvatar doctor={doctor} className="w-full h-full p-6 bg-white" />
          </div> */}
          <div className="rounded-4xl overflow-hidden shadow-2xl border-8 border-primary-50 bg-white h-[420px] sm:h-[470px] lg:h-[520px] max-h-[650px]">
            <DoctorAvatar doctor={doctor} className="w-full h-full rounded-3xl bg-white p-4 shadow-xl" />
          </div>
          
          <div className="absolute -bottom-6 -right-4 sm:-right-8 card p-5 max-w-[220px]">
            <p className="font-display font-bold text-ink">{doctor.name}</p>
            <p className="text-xs text-primary-500 font-semibold">{doctor.title}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="order-1 lg:order-2"
        >
          <span className="section-eyebrow mb-5 inline-flex">About The Doctor</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-5">
            Meet {doctor.name}, Your Partner in Women's Health
          </h2>
          <p className="text-ink/60 leading-relaxed mb-6">{doctor.bio}</p>

          <ul className="grid sm:grid-cols-2 gap-3 mb-8">
            {doctor.specializations.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-ink/80">
                <CheckCircle2 size={18} className="text-accent-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          <Link to="/doctors" className="btn-gradient">
            Meet Our Doctors <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
