import { experience } from "@/data/portfolio";

export function SiteExperience() {
  return (
    <section id="experience" className="site-section">
      <div className="site-wrap">
        <h2>Experience</h2>
        <ol className="site-jobs">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.dates}`}
              className={job.featured ? "site-job site-job--flagship" : "site-job"}
            >
              <div className="site-jobs__meta">
                <h3>
                  {job.title}
                  <span> · {job.company}</span>
                </h3>
                <p>{job.dates}</p>
              </div>
              <p>{job.context}</p>
              <ul>
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              {job.featured && (
                <a className="site-job__more" href="#tawuniya">
                  Read the Tawuniya case study
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
