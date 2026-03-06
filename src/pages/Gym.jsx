import PageHero from '../components/PageHero'
import ServicePageContent from '../components/ServicePageContent'

const services = [
  { title: 'Cardio Zone', desc: 'Treadmills, ellipticals, bikes and rowing machines for your cardio workout.' },
  { title: 'Strength Training', desc: 'Free weights, machines and functional equipment for muscle building.' },
  { title: 'Group Classes', desc: 'Yoga, HIIT, spinning, Zumba and more. Check our class schedule.' },
  { title: 'Personal Training', desc: 'One-on-one sessions with certified trainers for customized programs.' },
]

const hours = [
  'Mon - Fri: 5:30 AM - 10:00 PM',
  'Sat - Sun: 7:00 AM - 8:00 PM',
]

export default function Gym() {
  return (
    <>
      <PageHero
        title="Gym &"
        accent="Fitness"
        subtitle="Train harder. Live stronger."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920"
      />
      <ServicePageContent
        sectionTitle="Facilities & Services"
        services={services}
        ctaText="Get Membership"
        ctaLink="/contact"
        hours={hours}
        sidebarCta={{ title: 'New Member Deal', desc: 'First month 50% off. No sign-up fee.', btn: 'Join Now' }}
      />
    </>
  )
}
