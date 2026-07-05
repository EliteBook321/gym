import SectionTitle from '../components/SectionTitle'

const galleryItems = [
  {
    title: 'Royal Strength Lab',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Recovery Lounge',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Performance Floor',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Private Coaching',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Luxury Yoga Studio',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Elite Community Class',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
  },
]

function Gallery() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Gallery" title="Moments from our premium training environment." description="A glimpse into the atmosphere, design, and energy that define the Apex experience." />
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <article key={item.title} className="gallery-card">
              <div className="gallery-card__image" style={{ backgroundImage: `url(${item.image})` }} />
              <div className="gallery-card__overlay">
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
