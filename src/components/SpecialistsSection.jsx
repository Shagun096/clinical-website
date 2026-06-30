import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Award, CalendarPlus, ArrowRight, CheckCircle2 } from 'lucide-react'
import { doctors } from '../data/doctors'
import DoctorAvatar from './DoctorAvatar'
import SectionHeading from './SectionHeading'

export default function SpecialistsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Team"
          title="Our Specialists"
          description="Meet the expert team behind Neetu's Lab — dedicated to compassionate, evidence-based women's healthcare."
        />

        <div className="grid sm:grid-cols-2 gap-8 mt-12">
          {doctors.map((doc, i) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="card group overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Photo panel: clean white background, full photo always visible (object-contain)
              <div className="relative h-80 sm:h-96 bg-white border-b border-primary-50">
                <DoctorAvatar doctor={doc} className="w-full h-full p-6 bg-white" />
                <span className="absolute top-5 left-5 bg-gradient-brand text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-soft">
                  {doc.badge}
                </span>
                <span className="absolute top-5 right-5 bg-white border border-primary-100 text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-softer">
                  {doc.specialtyBadge}
                </span>
              </div> */}
              {/* Photo panel: clean white background, full photo always visible (object-contain) */}
              <div className="relative h-[420px] bg-white border-b border-primary-50">
                <DoctorAvatar doctor={doc} className="w-full h-full rounded-3xl bg-white p-4 shadow-xl" />
                <span className="absolute top-5 left-5 bg-gradient-brand text-white text-xs font-semibold px-3.5 py-1.5 rounded-full shadow-soft">
                  {doc.badge}
                </span>
                <span className="absolute top-5 right-5 bg-white border border-primary-100 text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-softer">
                  {doc.specialtyBadge} 
                </span> 
              </div>

              <div className="p-7">
                <h3 className="font-display font-bold text-2xl text-ink mb-0.5">{doc.name}</h3>
                <p className="text-sm text-primary-500 font-semibold mb-3">{doc.title}</p>
                <p className="text-primary-500 text-base font-bold mb-3">{doc.credentials}</p>

                <div className="flex items-center gap-2 text-sm font-semibold text-ink/70 mb-3">
                  <Award size={16} className="text-accent-500 shrink-0" />
                  {doc.experience}
                </div>

                <p className="text-[15px] text-ink/60 leading-relaxed mb-5">{doc.shortBio}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {doc.specializations.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/70 bg-primary-50 rounded-full px-3 py-1.5"
                    >
                      <CheckCircle2 size={12} className="text-accent-500" />
                      {s}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link to="/appointment" className="btn-gradient text-sm py-2.5 px-5">
                    <CalendarPlus size={15} /> Book Appointment
                  </Link>
                  <Link to={`/doctors#${doc.slug}`} className="btn-outline text-sm py-2.5 px-5">
                    View Full Profile <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
