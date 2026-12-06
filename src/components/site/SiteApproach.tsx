import { principles } from "@/data/portfolio";

export function SiteApproach() {
  return (
    <section id="approach" className="site-section site-section--rule">
      <div className="site-wrap">
        <h2>How I approach mobile engineering</h2>
        <p className="site-section__intro">
          I care about what happens after the screen is built: how a feature
          behaves under real production traffic, how it fails, how it performs,
          how it is tested, and how safely it reaches users.
        </p>
        <ol className="site-principles">
          {principles.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
