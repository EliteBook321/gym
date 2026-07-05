import SectionTitle from '../components/SectionTitle'
import BlogCard from '../components/BlogCard'
import { blogPosts } from '../data/siteData'

function Blog() {
  return (
    <div className="page-shell">
      <div className="container">
        <SectionTitle eyebrow="Blog" title="Insights designed to sharpen your routine and mindset." description="Read practical advice, recovery strategies, and performance tips from our team." />
        <div className="card-grid card-grid--3">
          {blogPosts.map((post) => (
            <BlogCard key={post.title} {...post} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Blog
