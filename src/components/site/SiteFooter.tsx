import { portfolio } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-wrap site-footer__bar">
        <p>
          © {new Date().getFullYear()} {portfolio.name}
        </p>
        <p>{portfolio.role}</p>
      </div>
    </footer>
  );
}
