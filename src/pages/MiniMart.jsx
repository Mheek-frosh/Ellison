import PageHero from '../components/PageHero'
import ServicePageContent from '../components/ServicePageContent'

const services = [
  { title: 'Fresh Produce', desc: 'Daily delivery of fresh fruits, vegetables and salad greens.' },
  { title: 'Dairy & Beverages', desc: 'Milk, yogurt, juices, soft drinks and energy drinks.' },
  { title: 'Groceries & Pantry', desc: 'Snacks, canned goods, pasta, rice and household staples.' },
  { title: 'Convenience Items', desc: 'Toiletries, basic pharmacy, magazines and more.' },
]

const hours = ['Mon - Sun: 7:00 AM - 10:00 PM']

export default function MiniMart() {
  return (
    <>
      <PageHero
        title="Mini"
        accent="Mart"
        subtitle="Fresh produce, daily essentials & everything you need"
        image="https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1920"
      />
      <ServicePageContent
        sectionTitle="What We Offer"
        services={services}
        hours={hours}
        sidebarCta={{ title: 'Promotion', desc: 'Members get 5% off every purchase. Ask in-store for details.' }}
      />
    </>
  )
}
