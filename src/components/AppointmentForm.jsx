import { useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, User, Phone, Mail, Stethoscope, CalendarDays, MessageSquare, CheckCircle2 } from 'lucide-react'
import { services } from '../data/services'
import { validateAppointmentForm } from '../utils/validation'

const initialState = { name: '', phone: '', email: '', service: '', date: '', message: '' }

export default function AppointmentForm({ embedded = false }) {
  const [values, setValues] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateAppointmentForm(values)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true)
      setValues(initialState)
    }
  }

  const inputClass =
    'w-full rounded-2xl border border-primary-100 bg-white/70 px-4 py-3 pl-11 text-sm text-ink placeholder:text-ink/40 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary transition-all'

  return (
    <section id="appointment-form" className={embedded ? '' : 'py-20 lg:py-28'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow mb-5 inline-flex">Book Your Visit</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-ink tracking-tight mb-5">
            Schedule a Consultation Today
          </h2>
          <p className="text-ink/60 leading-relaxed mb-8 max-w-md">
            Fill in your details and our team will confirm your appointment with Dr. Neetu Gupta within a
            few hours. For urgent concerns, please call us directly.
          </p>
          <ul className="space-y-3">
            {['Quick confirmation within hours', 'Flexible scheduling, 6 days a week', 'Private, judgment-free consultations'].map(
              (item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-medium text-ink/70">
                  <CheckCircle2 size={18} className="text-accent-500 shrink-0" />
                  {item}
                </li>
              )
            )}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-secondary-200/40 blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-56 h-56 rounded-full bg-primary-200/40 blur-3xl -z-10" />

          <div className="glass rounded-4xl p-7 sm:p-9">
            {submitted ? (
              <div className="text-center py-10">
                <span className="w-16 h-16 rounded-full bg-accent-50 text-accent-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} />
                </span>
                <h3 className="font-display font-bold text-xl text-ink mb-2">Appointment Requested!</h3>
                <p className="text-sm text-ink/60 mb-6">Our team will contact you shortly to confirm your visit.</p>
                <button onClick={() => setSubmitted(false)} className="btn-outline text-sm py-2.5 px-5">
                  Book Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                  <input
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Full Name"
                    className={inputClass}
                  />
                  {errors.name && <p className="text-xs text-primary-600 mt-1.5">{errors.name}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                    <input
                      name="phone"
                      value={values.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      className={inputClass}
                    />
                    {errors.phone && <p className="text-xs text-primary-600 mt-1.5">{errors.phone}</p>}
                  </div>
                  <div className="relative">
                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400" />
                    <input
                      name="email"
                      value={values.email}
                      onChange={handleChange}
                      placeholder="Email (optional)"
                      className={inputClass}
                    />
                    {errors.email && <p className="text-xs text-primary-600 mt-1.5">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Stethoscope size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 z-10" />
                    <select
                      name="service"
                      value={values.service}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Select Service</option>
                      {services.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && <p className="text-xs text-primary-600 mt-1.5">{errors.service}</p>}
                  </div>
                  <div className="relative">
                    <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-400 z-10" />
                    <input
                      type="date"
                      name="date"
                      value={values.date}
                      onChange={handleChange}
                      className={inputClass}
                    />
                    {errors.date && <p className="text-xs text-primary-600 mt-1.5">{errors.date}</p>}
                  </div>
                </div>

                <div className="relative">
                  <MessageSquare size={16} className="absolute left-4 top-3.5 text-primary-400" />
                  <textarea
                    name="message"
                    value={values.message}
                    onChange={handleChange}
                    placeholder="Tell us about your concern (optional)"
                    rows={3}
                    className={`${inputClass} pt-3 resize-none`}
                  />
                </div>

                <button type="submit" className="btn-gradient w-full justify-center text-sm py-3.5">
                  <CalendarPlus size={18} />
                  Request Appointment
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
