import PageHeader from '../components/PageHeader'
import ServicesGrid from '../components/ServicesGrid'
import AppointmentForm from '../components/AppointmentForm'
import FAQ from '../components/FAQ'

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our Services"
        title="Comprehensive Women's Healthcare Services"
        description="From pregnancy to menopause, explore the full range of obstetric and gynecological care available at Neetu's Lab."
      />
      <ServicesGrid showHeading={false} />
      <AppointmentForm />
      <FAQ />
    </>
  )
}
