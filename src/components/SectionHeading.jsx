import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start'
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`flex flex-col gap-4 max-w-2xl ${alignment}`}
    >
      {eyebrow && <span className="section-eyebrow mb-1 text-sm">{eyebrow}</span>}
      <h2 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.1]">{title}</h2>
      {description && <p className="text-ink/60 text-lg sm:text-xl leading-relaxed">{description}</p>}
    </motion.div>
  )
}
