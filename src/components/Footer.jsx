import { Link } from 'react-router-dom'
import { Stethoscope, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react'
import { navLinks } from '../data/nav'
import { services } from '../data/services'
import { clinicInfo } from '../data/clinicInfo'

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-4">
            <span className="w-11 h-11 rounded-2xl bg-gradient-brand flex items-center justify-center">
              <Stethoscope size={22} className="text-white" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold text-lg text-white">Neetu's Lab</span>
              <span className="text-[11px] text-primary-300 font-medium">Women's Healthcare</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed text-white/60">
            Compassionate Women's Healthcare for Every Stage of Life — premium obstetric and gynecological
            care led by Dr. Neetu Gupta.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="hover:text-primary-300 transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Our Services</h4>
          <ul className="space-y-2.5 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link to="/services" className="hover:text-primary-300 transition-colors">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-primary-300 mt-0.5 shrink-0" />
              <span>{clinicInfo.clinicAddress}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-primary-300 shrink-0" />
              <a href={`tel:+91${clinicInfo.phones.appointment}`} className="hover:text-primary-300 transition-colors">
                +91 {clinicInfo.phones.appointment}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-primary-300 shrink-0" />
              <a href={`mailto:${clinicInfo.email}`} className="hover:text-primary-300 transition-colors">{clinicInfo.email}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Neetu's Lab. All rights reserved.</p>
          <p>Designed for compassionate, premium women's healthcare.</p>
        </div>
      </div>
    </footer>
  )
}
