import PageHeader from '../components/PageHeader'
import ContactSection from '../components/ContactSection'
import AppointmentForm from '../components/AppointmentForm'

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title="We're Here to Help"
        description="Have a question or need to reschedule? Reach out and our team will respond promptly."
      />
      <ContactSection />
      <AppointmentForm embedded />
    </>
  )
}
