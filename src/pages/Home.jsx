import Hero from '../components/Hero'
import Stats from '../components/Stats'
import AboutDoctorSection from '../components/AboutDoctorSection'
import ServicesGrid from '../components/ServicesGrid'
import WhyChooseUs from '../components/WhyChooseUs'
import SpecialistsSection from '../components/SpecialistsSection'
import Testimonials from '../components/Testimonials'
import AppointmentForm from '../components/AppointmentForm'
import FAQ from '../components/FAQ'
import ContactSection from '../components/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutDoctorSection />
      <ServicesGrid limit={6} />
      <WhyChooseUs />
      <SpecialistsSection />
      <Testimonials />
      <AppointmentForm />
      <FAQ />
      <ContactSection />
    </>
  )
}
