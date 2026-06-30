import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GraduationCap, Award, Stethoscope, CalendarPlus, CheckCircle2, Trophy } from 'lucide-react'
import DoctorAvatar from './DoctorAvatar'

export default function DoctorProfile({ doctor, reverse = false }) {
  return (
    <section id={doctor.slug} className="scroll-mt-24 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Large banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-4xl overflow-hidden shadow-soft h-56 sm:h-72 mb-10"
        >
          {doctor.bannerImage ? (
            <img src={doctor.bannerImage} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gradient-brand" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
          <div className="absolute bottom-6 left-6 sm:left-10 text-white">
            <span className="inline-flex bg-white/20 backdrop-blur text-white text-xs font-semibold px-3.5 py-1.5 rounded-full mb-2">
              {doctor.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">{doctor.name}</h2>
          </div>
        </motion.div>

        <div className={`relative grid lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 items-start ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
          {/* Photo + stats card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* <div className="rounded-4xl overflow-hidden shadow-2xl border-8 border-white bg-white mx-auto w-full max-w-[450px] h-[400px] sm:h-[440px] max-h-[650px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
              <DoctorAvatar doctor={doctor} className="w-full h-full p-6 bg-white" priority />
            </div> */}
            <div className="rounded-4xl overflow-hidden shadow-2xl border-8 border-white bg-white mx-auto w-full max-w-[450px] h-[450px] sm:h-[490px] lg:h-[520px] max-h-[650px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
              <DoctorAvatar doctor={doctor} className="w-full h-full rounded-3xl bg-white p-4 shadow-xl" priority />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 max-w-[450px] mx-auto">
              {doctor.stats.map((s) => (
                <div key={s.label} className="card p-3 text-center">
                  <p className="font-display font-bold text-primary text-lg">{s.value}</p>
                  <p className="text-[10px] text-ink/50 font-medium leading-tight mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="pt-2 sm:pt-4"
          >
            <p className="text-primary-500 font-bold text-lg mb-1">{doctor.credentials}</p>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-ink mb-1">{doctor.title}</h3>
            <p className="text-base text-accent-600 font-bold mb-5 flex items-center gap-2">
              <Award size={18} /> {doctor.experience}
            </p>

            <p className="text-ink/60 text-[17px] leading-relaxed mb-8">{doctor.bio}</p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                  <Stethoscope size={18} className="text-primary" /> Areas of Expertise
                </h4>
                <ul className="space-y-2.5">
                  {doctor.specializations.map((s) => (
                    <li key={s} className="flex items-center gap-2.5 text-sm text-ink/70">
                      <CheckCircle2 size={16} className="text-accent-500 shrink-0" /> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                    <GraduationCap size={18} className="text-primary" /> Qualifications
                  </h4>
                  <ul className="space-y-2.5">
                    {doctor.education.map((e) => (
                      <li key={e} className="flex items-center gap-2.5 text-sm text-ink/70">
                        <Award size={16} className="text-accent-500 shrink-0" /> {e}
                      </li>
                    ))}
                  </ul>
                </div>

                {doctor.awards.length > 0 && (
                  <div>
                    <h4 className="font-display font-semibold text-ink mb-3 flex items-center gap-2">
                      <Trophy size={18} className="text-primary" /> Awards & Recognition
                    </h4>
                    <ul className="space-y-2.5">
                      {doctor.awards.map((a) => (
                        <li key={a} className="flex items-center gap-2.5 text-sm text-ink/70">
                          <CheckCircle2 size={16} className="text-accent-500 shrink-0" /> {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <Link to="/appointment" className="btn-gradient">
              <CalendarPlus size={18} /> Book Appointment with {doctor.name}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
