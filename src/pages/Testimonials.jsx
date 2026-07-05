import SectionTitle from '../components/SectionTitle'
import TestimonialCard from '../components/TestimonialCard'
import { testimonials } from '../data/siteData'

function Testimonials() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Testimonials" title="Members who value performance, comfort, and evidence-based coaching." description="Real stories from people committed to better habits and stronger bodies." />
        <div className="card-grid card-grid--3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} {...testimonial} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Testimonials
