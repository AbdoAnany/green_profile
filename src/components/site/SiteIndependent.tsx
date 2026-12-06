import { independent } from "@/data/portfolio";

export function SiteIndependent() {
  return (
    <section id="projects" className="site-section site-section--rule">
      <div className="site-wrap">
        <h2>Independent work</h2>
        <p className="site-section__intro">
          Smaller products and experiments. They do not sit next to Tawuniya or
          GLC as equivalent proof.
        </p>
        <ul className="site-indie">
          {independent.map((item) => (
            <li key={item.title}>
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                <h3>{item.title}</h3>
                <p>{item.blurb}</p>
                <p className="site-indie__tags">{item.tags.join(" · ")}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
