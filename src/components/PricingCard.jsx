function PricingCard({ name, price, description, features, featured }) {
  return (
    <article className={`card pricing-card ${featured ? 'pricing-card--featured' : ''}`}>
      {featured && <span className="pricing-card__badge">Most Popular</span>}
      <h3 className="pricing-card__name">{name}</h3>
      <p className="pricing-card__description">{description}</p>
      <div className="pricing-card__price">{price}<span>/mo</span></div>
      <ul className="pricing-card__features">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <a href="/contact" className="button button--primary pricing-card__button">Choose Plan</a>
    </article>
  )
}

export default PricingCard
