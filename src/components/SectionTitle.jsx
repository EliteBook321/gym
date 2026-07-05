function SectionTitle({ eyebrow, title, description, align = 'center' }) {
  return (
    <div className={`section-title ${align === 'left' ? 'section-title--left' : ''}`}>
      {eyebrow && <p className="section-title__eyebrow">{eyebrow}</p>}
      <h2 className="section-title__title">{title}</h2>
      {description && <p className="section-title__description">{description}</p>}
    </div>
  )
}

export default SectionTitle
