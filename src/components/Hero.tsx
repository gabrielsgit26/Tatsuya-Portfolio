import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6'

export const Hero = () => (
  <section className="hero" id="home">
    <div className="container hero-grid">
      <div className="hero-copy">
        <p className="hero-eyebrow">Full-stack developer · Web · SaaS · Games</p>
        <h1 className="hero-title">
          Thoughtful digital products, <em>built to work.</em>
        </h1>
        <p className="hero-description">
          I&apos;m Tatsuya, a full-stack developer with 4+ years of experience.
          I build websites, web apps, SaaS tools and interactive games, bringing
          the interface and the engineering together with care.
        </p>

        <div className="hero-actions">
          <a className="button-primary" href="#projects">
            Explore my work <FaArrowRight size={13} />
          </a>
          <a className="button-secondary" href="mailto:apextechnicalconsulting@gmail.com">
            Get in touch <FaArrowUpRightFromSquare size={11} />
          </a>
        </div>

        <div className="hero-meta">
          <span>Design with purpose</span>
          <span className="hero-meta-dot" />
          <span>Built from frontend to backend</span>
        </div>

        <div className="stats-row" aria-label="Portfolio summary">
          <div>
            <span className="stat-value">4+ years</span>
            <span className="stat-label">Experience</span>
          </div>
          <div>
            <span className="stat-value">6 projects</span>
            <span className="stat-label">Selected work</span>
          </div>
          <div>
            <span className="stat-value">End to end</span>
            <span className="stat-label">From idea to build</span>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src="/assets/portfolio/Warm Modern Developer Workspace.png"
          alt="A workspace showing a selection of digital products and software interfaces"
          fetchPriority="high"
        />
        <div className="hero-visual-caption">
          <span>A selection of things I&apos;ve been building</span>
          <span>Websites · Software · Games</span>
        </div>
      </div>
    </div>
  </section>
)
