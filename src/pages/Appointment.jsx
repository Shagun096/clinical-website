import PageHeader from '../components/PageHeader'
import AppointmentForm from '../components/AppointmentForm'
import FAQ from '../components/FAQ'

export default function Appointment() {
  return (
    <>
      <PageHeader
        eyebrow="Book a Visit"
        title="Schedule Your Appointment"
        description="Choose a service and preferred date — our team will confirm your visit shortly."
      />
      <AppointmentForm embedded />
      <FAQ />
    </>
  )
}
