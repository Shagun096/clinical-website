import { motion } from 'framer-motion'
import { Target, Eye, HeartHandshake } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Stats from '../components/Stats'
import WhyChooseUs from '../components/WhyChooseUs'
import Testimonials from '../components/Testimonials'

const values = [
  { icon: Target, title: 'Our Mission', text: 'To provide accessible, personalized, and compassionate gynecological and obstetric care to every woman who walks through our doors.' },
  { icon: Eye, title: 'Our Vision', text: 'To be the most trusted name in women\'s healthcare — known for clinical excellence and genuine human connection.' },
  { icon: HeartHandshake, title: 'Our Promise', text: 'Every patient is treated with dignity, privacy, and a care plan built specifically around her needs.' },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Neetu's Lab"
        title="Dedicated to Women's Health & Wellbeing"
        description="Neetu's Lab was founded on a simple belief: every woman deserves expert, compassionate care at every stage of her life."
      />
      <Stats />

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="rounded-4xl overflow-hidden shadow-soft border-8 border-primary-50"
          >
            <img
              src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=900&auto=format&fit=crop"
              alt="Neetu's Lab clinic interior"
              className="w-full h-[420px] object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-eyebrow mb-5 inline-flex">Our Story</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-5">
              A Clinic Built on Trust and Expertise
            </h2>
            <p className="text-ink/60 leading-relaxed mb-4">
              Neetu's Lab was established to bridge the gap between advanced obstetric and gynecological
              medicine and warm, personal patient care. Under the leadership of Dr. Neetu Gupta, our clinic
              has grown into a trusted destination for women seeking expert guidance through pregnancy,
              fertility challenges, hormonal health, and preventive wellness.
            </p>
            <p className="text-ink/60 leading-relaxed">
              We believe healthcare should never feel rushed or impersonal. That's why every consultation
              at Neetu's Lab is built around listening first — understanding your concerns, your history,
              and your goals — before recommending a path forward.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid sm:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card p-8 text-center"
            >
              <span className="w-14 h-14 mx-auto rounded-2xl bg-gradient-brand flex items-center justify-center mb-5 shadow-soft">
                <v.icon size={24} className="text-white" />
              </span>
              <h3 className="font-display font-semibold text-lg text-ink mb-2">{v.title}</h3>
              <p className="text-sm text-ink/60 leading-relaxed">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <WhyChooseUs />
      <Testimonials />
    </>
  )
}
