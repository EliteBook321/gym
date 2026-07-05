import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import ProgramCard from '../components/ProgramCard'
import TrainerCard from '../components/TrainerCard'
import PricingCard from '../components/PricingCard'
import TestimonialCard from '../components/TestimonialCard'
import BlogCard from '../components/BlogCard'
import Button from '../components/Button'
import { heroStats, programs, trainers, memberships, testimonials, blogPosts } from '../data/siteData'

function Home() {
  const heroImage = 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80'

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <motion.div
            className="hero__content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="hero__eyebrow">Luxury Fitness • India’s Premium Performance Club</p>
            <h1>Train like royalty in a sanctuary built for elite living.</h1>
            <p className="hero__description">
              Discover a refined fitness experience with elite coaching, immersive recovery rituals, and transformative programming designed for India’s ambitious professionals.
            </p>
            <div className="hero__actions">
              <Button to="/membership">Start Your Journey</Button>
              <Button to="/programs" variant="secondary">Explore Programs</Button>
            </div>
            <div className="hero__stats">
              {heroStats.map((stat) => (
                <div key={stat.label} className="hero__stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="hero__visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <div
              className="hero__visual-card"
              style={{ backgroundImage: `linear-gradient(135deg, rgba(209,31,45,0.38), rgba(0,0,0,0.8)), url(${heroImage})` }}
            >
              <div className="hero__visual-glow" />
              <div className="hero__visual-content">
                <p>Signature Training</p>
                <h2>Strength • Mobility • Recovery</h2>
                <Link to="/trainers" className="text-link">Meet our experts</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionTitle
            eyebrow="Why Apex"
            title="Built for ambitious people who expect more."
            description="Every detail is crafted to support discipline, confidence, and visible results."
          />
          <div className="feature-grid">
            <article className="card feature-card">
              <h3>Personalized Coaching</h3>
              <p>Tailored plans matched to your goals, schedule, and recovery capacity.</p>
            </article>
            <article className="card feature-card">
              <h3>Luxury Environment</h3>
              <p>Thoughtful design, premium amenities, and a calm atmosphere that keeps you focused.</p>
            </article>
            <article className="card feature-card">
              <h3>Elite Results</h3>
              <p>Progress tracking, motion analysis, and expert support for measurable growth.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Programs"
            title="Choose a path crafted for your ambition."
            description="From performance strength to recovery-focused movement, every program is built to transform."
          />
          <div className="card-grid card-grid--4">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--accent">
        <div className="container">
          <SectionTitle
            eyebrow="Membership"
            title="Flexible memberships for every stage of your journey."
            description="Upgrade whenever your goals evolve."
          />
          <div className="card-grid card-grid--3">
            {memberships.map((membership) => (
              <PricingCard key={membership.name} {...membership} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Trainers"
            title="Meet the experts behind the experience."
            description="Highly qualified coaches focused on precision, accountability, and results."
          />
          <div className="card-grid card-grid--4">
            {trainers.map((trainer) => (
              <TrainerCard key={trainer.name} {...trainer} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionTitle
            eyebrow="Testimonials"
            title="Trusted by athletes, founders, and high performers."
          />
          <div className="card-grid card-grid--3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.author} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Latest Insights"
            title="Stay sharp with expert guidance."
          />
          <div className="card-grid card-grid--3">
            {blogPosts.map((post) => (
              <BlogCard key={post.title} {...post} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
