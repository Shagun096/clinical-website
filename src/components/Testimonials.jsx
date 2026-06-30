import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import { testimonials } from '../data/content'
import SectionHeading from './SectionHeading'

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Trusted by Thousands of Women"
          description="Real experiences from patients who found compassionate, expert care at Neetu's Lab."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-6 flex flex-col gap-4 hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300"
            >
              <Quote size={28} className="text-primary-200" />
              <p className="text-sm text-ink/70 leading-relaxed flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-1 text-accent-500">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={13} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-primary-50">
                <span className="w-10 h-10 rounded-full bg-gradient-brand text-white text-sm font-bold flex items-center justify-center">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-ink/50">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
