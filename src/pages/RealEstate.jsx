import PageHero from '../components/PageHero'
import ServicePageContent from '../components/ServicePageContent'

const services = [
  { title: 'Buy', desc: 'Browse residential and commercial listings. We help you find the perfect property.' },
  { title: 'Sell', desc: 'Expert valuation, marketing and negotiation for the best sale price.' },
  { title: 'Rent', desc: 'Apartment and house rentals. Tenant and landlord representation.' },
  { title: 'Property Management', desc: 'Full-service management for landlords. Maintenance, leasing and more.' },
]

const hours = [
  'Mon - Fri: 9:00 AM - 6:00 PM',
  'Sat: 10:00 AM - 4:00 PM',
]

export default function RealEstate() {
  return (
    <>
      <PageHero
        title="Real"
        accent="Estate"
        subtitle="Find your dream home. Sell with confidence."
        image="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920"
      />
      <ServicePageContent
        sectionTitle="Our Services"
        services={services}
        ctaText="Inquire Now"
        ctaLink="/contact"
        hours={hours}
        sidebarCta={{ title: 'Free Consultation', desc: 'Get a no-obligation property valuation today.', btn: 'Book Now' }}
      />
    </>
  )
}
