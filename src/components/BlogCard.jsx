function BlogCard({ title, category, date, excerpt, image }) {
  return (
    <article className="card blog-card">
      <div className="blog-card__image">
        {image ? <img src={image} alt={title} loading="lazy" /> : null}
      </div>
      <div className="blog-card__content">
        <p className="blog-card__meta">{category} • {date}</p>
        <h3>{title}</h3>
        <p>{excerpt}</p>
        <a href="/blog" className="blog-card__link">Read More</a>
      </div>
    </article>
  )
}

export default BlogCard
