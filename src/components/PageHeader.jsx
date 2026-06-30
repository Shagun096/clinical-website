import { motion } from 'framer-motion'

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <section className="relative bg-gradient-soft overflow-hidden">
      <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-primary-100/60 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-secondary-100/50 blur-3xl" />
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 py-16 lg:py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow && <span className="section-eyebrow mb-5 inline-flex">{eyebrow}</span>}
          <h1 className="text-5xl sm:text-6xl font-bold text-ink tracking-tight mb-4 leading-[1.05]">{title}</h1>
          {description && <p className="text-ink/60 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto">{description}</p>}
        </motion.div>
      </div>
    </section>
  )
}
