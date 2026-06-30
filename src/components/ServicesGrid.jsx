import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as Icons from 'lucide-react'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import SectionHeading from './SectionHeading'

export default function ServicesGrid({ limit, showHeading = true, showCta = true }) {
  const list = limit ? services.slice(0, limit) : services

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="What We Offer"
            title="Comprehensive Care, Every Step of the Way"
            description="From first prenatal visit to long-term wellness, our services are designed around your needs at every stage of life."
          />
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {list.map((service, i) => {
            const Icon = Icons[service.icon] || Icons.HeartPulse
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="card group p-7 hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-soft flex items-center justify-center mb-5 group-hover:bg-gradient-brand transition-colors duration-300">
                  <Icon size={26} className="text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{service.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed mb-4">{service.short}</p>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all duration-300"
                >
                  Learn more <ArrowUpRight size={15} />
                </Link>
              </motion.div>
            )
          })}
        </div>

        {showCta && limit && (
          <div className="text-center mt-12">
            <Link to="/services" className="btn-outline">
              View All Services
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
