import { caseStudies, portfolio, proof } from "@/data/portfolio";

const productShot = caseStudies.find((study) => study.id === "tawuniya");

export function SiteHero() {
  return (
    <section id="hero" className="site-hero">
      <div className="site-wrap site-hero__grid">
        <div className="site-hero__copy">
          <div className="site-hero__identity">
            <figure className="site-hero__photo">
              <img
                src={portfolio.image}
                alt={portfolio.imageAlt}
                width={640}
                height={640}
              />
            </figure>
            <p className="site-status">{portfolio.availability}</p>
          </div>
          <h1>
            <span className="site-hero__name">{portfolio.name}</span>
            <span className="site-hero__role">
              {portfolio.role} {portfolio.specialty}
            </span>
          </h1>
          <p className="site-hero__lede">{portfolio.summary}</p>
          <p className="site-hero__now">{portfolio.now}</p>
          <p className="site-hero__meta">{portfolio.location}</p>
          <div className="site-actions">
            <a className="site-btn site-btn--solid" href="#work">
              View case studies
            </a>
            <a className="site-btn site-btn--ghost" href="#contact">
              Contact
            </a>
            <a
              className="site-btn site-btn--ghost"
              href={portfolio.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              CV
            </a>
          </div>
        </div>
        <dl className="site-proof">
          {proof.map((item) => (
            <div key={item.label} className="site-proof__item">
              <dt>{item.value}</dt>
              <dd>{item.label}</dd>
            </div>
          ))}
        </dl>
        {productShot && (
          <figure className="site-hero__product">
            <a href={`#${productShot.id}`} aria-label={productShot.imageAlt}>
              <img
                src={productShot.image}
                alt=""
                width={1080}
                height={1920}
              />
            </a>
            <figcaption>
              <a href={`#${productShot.id}`}>{productShot.title}</a>
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
