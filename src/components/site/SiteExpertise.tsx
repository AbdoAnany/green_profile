import { expertise } from "@/data/portfolio";

export function SiteExpertise() {
  return (
    <section id="expertise" className="site-section">
      <div className="site-wrap">
        <h2>Expertise</h2>
        <p className="site-section__intro">
          Tools I use on production apps. Not a sticker sheet.
        </p>
        <div className="site-skills">
          {expertise.map((group) => (
            <div key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
