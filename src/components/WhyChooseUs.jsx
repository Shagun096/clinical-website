import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { whyChooseUs } from '../data/content'
import SectionHeading from './SectionHeading'

export default function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Neetu's Lab"
          title="Care That Feels Personal, Backed by Expertise"
          description="We combine clinical excellence with genuine warmth — because women's healthcare deserves both."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {whyChooseUs.map((item, i) => {
            const Icon = Icons[item.icon] || Icons.HeartHandshake
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white rounded-3xl shadow-softer p-7 text-center hover:shadow-soft hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-accent flex items-center justify-center mb-5 shadow-soft">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="font-display font-semibold text-ink mb-2">{item.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
