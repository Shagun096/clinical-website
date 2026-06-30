import PageHeader from '../components/PageHeader'
import DoctorProfile from '../components/DoctorProfile'
import { doctors } from '../data/doctors'
import Testimonials from '../components/Testimonials'

export default function Doctors() {
  return (
    <>
      <PageHeader
        eyebrow="Our Team"
        title="Meet Our Specialists"
        description="Two dedicated experts, one shared commitment to compassionate, evidence-based women's healthcare."
      />

      {doctors.map((doc, i) => (
        <div key={doc.id} className={i > 0 ? 'border-t border-primary-50' : ''}>
          <DoctorProfile doctor={doc} reverse={i % 2 === 1} />
        </div>
      ))}

      <Testimonials />
    </>
  )
}
