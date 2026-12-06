import { useEffect, useState } from "react";
import { nav, portfolio } from "@/data/portfolio";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  const close = () => setOpen(false);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((node): node is HTMLElement => node !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-32% 0px -55% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="site-wrap site-header__bar">
        <a href="#hero" className="site-wordmark" onClick={close}>
          {portfolio.name}
        </a>
        <nav className="site-nav" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current === item.href.slice(1) ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
          <a
            className="site-cv"
            href={portfolio.resume}
            target="_blank"
            rel="noopener noreferrer"
          >
            CV
          </a>
        </nav>
        <button
          type="button"
          className="site-menu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="site-nav-mobile" aria-label="Mobile">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={current === item.href.slice(1) ? "true" : undefined}
              onClick={close}
            >
              {item.label}
            </a>
          ))}
          <a
            href={portfolio.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
