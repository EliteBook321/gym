function ProgramCard({ title, description, duration, difficulty, icon, image }) {
  return (
    <article className="card program-card">
      <div className="program-card__media">
        {image ? <img src={image} alt={title} loading="lazy" /> : null}
      </div>
      <div className="program-card__body">
        <div className="program-card__icon">{icon}</div>
        <h3 className="program-card__title">{title}</h3>
        <p className="program-card__description">{description}</p>
        <div className="program-card__meta">
          <span>{duration}</span>
          <span>{difficulty}</span>
        </div>
      </div>
    </article>
  )
}

export default ProgramCard
