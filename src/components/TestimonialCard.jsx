function TestimonialCard({ quote, author, role }) {
  return (
    <article className="card testimonial-card">
      <p className="testimonial-card__quote">“{quote}”</p>
      <div className="testimonial-card__author">
        <h3>{author}</h3>
        <p>{role}</p>
      </div>
    </article>
  )
}

export default TestimonialCard
