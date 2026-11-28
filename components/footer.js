import Link from "next/link";
import { experiments, site } from "../content/site";

export default function Footer() {
  return <footer className="site-footer shell">
    <span>{site.name}</span>
    <div className="footer-links">
      {experiments.length > 0 && <Link href="/lab">Lab</Link>}
      <a href={site.github}>GitHub</a>
      <a href={`mailto:${site.email}`}>Email</a>
    </div>
  </footer>;
}
