import { caseStudies } from "@/data/portfolio";

export function SiteCaseStudies() {
  return (
    <section id="work" className="site-section">
      <div className="site-wrap">
        <h2>Selected work</h2>
        <p className="site-section__intro">
          Two production systems. Not a grid of tutorials.
        </p>
        <div className="site-cases">
          {caseStudies.map((study) => (
            <article
              key={study.id}
              id={study.id}
              className={
                study.id === "tawuniya" ? "site-case site-case--flagship" : "site-case"
              }
            >
              <header className="site-case__head">
                <p className="site-case__kicker">{study.kicker}</p>
                <h3>{study.title}</h3>
                <p className="site-case__sub">{study.subtitle}</p>
              </header>
              {study.id === "tawuniya" && (
                <nav className="site-case__index" aria-label="Tawuniya case study">
                  <a href="#tawuniya-owned">
                    <span>01</span> What I worked on
                  </a>
                  <a href="#tawuniya-decisions">
                    <span>02</span> Engineering decisions
                  </a>
                  <a href="#tawuniya-result">
                    <span>03</span> Result
                  </a>
                </nav>
              )}
              <div className="site-case__media">
                <img src={study.image} alt={study.imageAlt} />
                <a
                  href={study.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View in store
                </a>
              </div>
              <p className="site-prose">{study.product}</p>
              <dl className="site-case__facts">
                <div>
                  <dt>Context</dt>
                  <dd>{study.context}</dd>
                </div>
                <div>
                  <dt>Challenge</dt>
                  <dd>{study.challenge}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{study.role}</dd>
                </div>
              </dl>
              {"owned" in study && (
                <div className="site-case__out site-case__chapter" id="tawuniya-owned">
                  <h4>
                    <span className="site-case__num">01</span>
                    What I worked on
                  </h4>
                  <ul>
                    {study.owned.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="site-case__cols">
                <div
                  className={study.id === "tawuniya" ? "site-case__chapter" : undefined}
                  id={study.id === "tawuniya" ? "tawuniya-decisions" : undefined}
                >
                  <h4>
                    {study.id === "tawuniya" && (
                      <span className="site-case__num">02</span>
                    )}
                    Engineering decisions
                  </h4>
                  <ul>
                    {study.approach.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>In the product</h4>
                  <ul>
                    {study.implementation.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                className={
                  study.id === "tawuniya"
                    ? "site-case__out site-case__chapter"
                    : "site-case__out"
                }
                id={study.id === "tawuniya" ? "tawuniya-result" : undefined}
              >
                <h4>
                  {study.id === "tawuniya" && (
                    <span className="site-case__num">03</span>
                  )}
                  Result
                </h4>
                <ul>
                  {study.results.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p>{study.lesson}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
