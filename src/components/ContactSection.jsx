// import { motion } from 'framer-motion'
// import { MapPin, Phone, Mail, Clock, Building2 } from 'lucide-react'
// import SectionHeading from './SectionHeading'
// import { clinicInfo } from '../data/clinicInfo'

// const contactItems = [
//   { icon: MapPin, label: 'Clinic Address', value: clinicInfo.clinicAddress },
//   { icon: Building2, label: 'Morning Hours', value: `${clinicInfo.hospitalName} · ${clinicInfo.timings[0].value}` },
//   { icon: Phone, label: 'Appointment / Hospital', value: `+91 ${clinicInfo.phones.appointment}  ·  ${clinicInfo.phones.hospital}` },
//   { icon: Mail, label: 'Email', value: clinicInfo.email },
//   { icon: Clock, label: 'Clinic Hours (Mon – Sat)', value: clinicInfo.timings[1].value },
// ]

// export default function ContactSection() {
//   return (
//     <section className="py-20 lg:py-28 bg-gradient-soft">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionHeading
//           eyebrow="Visit Us"
//           title="We'd Love to See You"
//           description="Reach out to schedule a visit or ask any questions — our team responds quickly."
//         />

//         <div className="grid lg:grid-cols-2 gap-8 mt-12 items-stretch">
//           <motion.div
//             initial={{ opacity: 0, x: -24 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-60px' }}
//             transition={{ duration: 0.6 }}
//             className="card p-8 flex flex-col justify-center gap-6"
//           >
//             {contactItems.map(({ icon: Icon, label, value }) => (
//               <div key={label} className="flex items-start gap-4">
//                 <span className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center shrink-0 shadow-soft">
//                   <Icon size={20} className="text-white" />
//                 </span>
//                 <div>
//                   <p className="text-xs font-semibold text-primary-500 uppercase tracking-wide mb-0.5">{label}</p>
//                   <p className="text-ink/80 font-semibold text-lg leading-snug">{value}</p>
//                 </div>
//               </div>
//             ))}
//             <p className="text-xs text-ink/40 pt-2 border-t border-primary-50">{clinicInfo.closed} · {clinicInfo.registration}</p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, x: 24 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-60px' }}
//             transition={{ duration: 0.6 }}
//             className="rounded-3xl overflow-hidden shadow-softer border border-primary-50 min-h-[320px]"
//           >
//             <iframe
//               title="Neetu's Lab Location"
//               src="https://www.google.com/maps?q=E-41+Lajpat+Nagar+Sahibabad&output=embed"
//               width="100%"
//               height="100%"
//               style={{ border: 0, minHeight: 320 }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//             />
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   )
// }
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { clinicInfo } from '../data/clinicInfo'

const contactItems = [
  { icon: MapPin, label: 'Clinic Address', value: clinicInfo.clinicAddress },
  { icon: Phone, label: 'Appointment / Hospital', value: `+91 ${clinicInfo.phones.appointment}  ·  ${clinicInfo.phones.hospital}` },
  { icon: Mail, label: 'Email', value: clinicInfo.email },
  { icon: Clock, label: clinicInfo.timings[0].label, value: clinicInfo.timings[0].value },
  { icon: Clock, label: clinicInfo.timings[1].label, value: clinicInfo.timings[1].value },
]

export default function ContactSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-soft">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          eyebrow="Visit Us"
          title="We'd Love to See You"
          description="Reach out to schedule a visit or ask any questions — our team responds quickly."
        />

        <div className="grid lg:grid-cols-2 gap-8 mt-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="card p-8 flex flex-col justify-center gap-6"
          >
            {contactItems.map(({ icon: Icon, label, value }, i) => (
              <div key={`${label}-${i}`} className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-2xl bg-gradient-brand flex items-center justify-center shrink-0 shadow-soft">
                  <Icon size={20} className="text-white" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-primary-500 uppercase tracking-wide mb-0.5">{label}</p>
                  <p className="text-ink/80 font-semibold text-lg leading-snug">{value}</p>
                </div>
              </div>
            ))}
            <p className="text-xs text-ink/40 pt-2 border-t border-primary-50">{clinicInfo.closed} · {clinicInfo.registration}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-softer border border-primary-50 min-h-[320px]"
          >
            <iframe
              title="Neetu's Lab Location"
              src="https://www.google.com/maps?q=E-41+Lajpat+Nagar+Sahibabad&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}