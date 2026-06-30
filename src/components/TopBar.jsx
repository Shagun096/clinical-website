// import { Phone, Mail, Clock, MapPin } from 'lucide-react'
// import { clinicInfo } from '../data/clinicInfo'

// export default function TopBar() {
//   return (
//     <div className="hidden md:block bg-ink text-white/90 text-sm">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2.5 flex items-center justify-between">
//         <div className="flex items-center gap-6">
//           <a href={`tel:+91${clinicInfo.phones.appointment}`} className="flex items-center gap-2 hover:text-primary-300 transition-colors font-medium">
//             <Phone size={14} />
//             <span>+91 {clinicInfo.phones.appointment}</span>
//           </a>
//           <a href={`mailto:${clinicInfo.email}`} className="flex items-center gap-2 hover:text-primary-300 transition-colors">
//             <Mail size={14} />
//             <span>{clinicInfo.email}</span>
//           </a>
//           <span className="flex items-center gap-2 text-white/70">
//             <MapPin size={14} />
//             <span>{clinicInfo.hospitalName}, Sahibabad</span>
//           </span>
//         </div>
//         <div className="flex items-center gap-2 text-white/70">
//           <Clock size={14} />
//           <span>Mon – Sat: 11:00 AM – 2:00 PM &amp; 6:00 PM – 8:00 PM</span>
//         </div>
//       </div>
//     </div>
//   )
// }
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import { clinicInfo } from '../data/clinicInfo'

export default function TopBar() {
  return (
    <div className="hidden md:block bg-ink text-white/90 text-sm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href={`tel:+91${clinicInfo.phones.appointment}`} className="flex items-center gap-2 hover:text-primary-300 transition-colors font-medium">
            <Phone size={14} />
            <span>+91 {clinicInfo.phones.appointment}</span>
          </a>
          <a href={`mailto:${clinicInfo.email}`} className="flex items-center gap-2 hover:text-primary-300 transition-colors">
            <Mail size={14} />
            <span>{clinicInfo.email}</span>
          </a>
          <span className="flex items-center gap-2 text-white/70">
            <MapPin size={14} />
            <span>Sahibabad, Ghaziabad</span>
          </span>
        </div>
        <div className="flex items-center gap-2 text-white/70">
          <Clock size={14} />
          <span>Mon – Sat: 11:00 AM – 2:00 PM &amp; 6:00 PM – 8:00 PM</span>
        </div>
      </div>
    </div>
  )
}