import PageHero from '../components/PageHero'
import ServicePageContent from '../components/ServicePageContent'

const services = [
  { title: 'Facial Treatments', desc: 'Custom facials, deep cleansing, anti-aging & hydrating treatments using premium products.' },
  { title: 'Body Massage', desc: 'Swedish, deep tissue, hot stone & aromatherapy massages for total relaxation.' },
  { title: 'Body Wraps & Scrubs', desc: 'Detoxifying wraps, exfoliating scrubs & body polishing for smooth, glowing skin.' },
  { title: 'Manicure & Pedicure', desc: 'Classic and gel manicures, spa pedicures with premium nail care.' },
]

const hours = [
  'Mon - Fri: 9:00 AM - 8:00 PM',
  'Sat: 10:00 AM - 6:00 PM',
  'Sun: 11:00 AM - 5:00 PM',
]

export default function BeautySpa() {
  return (
    <>
      <PageHero
        title="Beauty"
        accent="Spa"
        subtitle="Indulge in luxury treatments that rejuvenate body and soul"
        image="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920"
      />
      <ServicePageContent
        sectionTitle="Our Treatments"
        services={services}
        ctaText="Book Appointment"
        ctaLink="/contact"
        hours={hours}
        sidebarCta={{ title: 'First Visit?', desc: 'Get 15% off your first treatment', btn: 'Claim Offer' }}
      />
    </>
  )
}
