import Link from "next/link";
import { Github, Mail } from "lucide-react";
import { experiments, site } from "../content/site";

export default function Footer() {
  return <footer className="site-footer shell">
    <div className="footer-identity">
      <Link href="/">{site.name}</Link>
      <span>Developer · {site.institution}</span>
    </div>
    <div className="footer-links">
      {experiments.length > 0 && <Link href="/lab">Lab</Link>}
      <a href={site.github}><Github size={16} aria-hidden="true" /> GitHub</a>
      <a href={`mailto:${site.email}`}><Mail size={16} aria-hidden="true" /> Email</a>
    </div>
  </footer>;
}
