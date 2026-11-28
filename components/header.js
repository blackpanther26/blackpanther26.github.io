import Link from "next/link";
import { useRouter } from "next/router";
import { Github, Moon, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { site } from "../content/site";

const navigation = [
  { label: "Projects", path: "/projects" },
  { label: "Research", path: "/research" },
  { label: "Writing", path: "/blogs", alternate: "/posts/" },
  { label: "About", path: "/about" },
];

export function Monogram() {
  return <svg className="monogram" viewBox="0 0 36 36" aria-hidden="true">
    <rect width="36" height="36" rx="8" fill="currentColor" />
    <path d="M9 24V12h4.1a3.7 3.7 0 0 1 0 7.4H9m17.8-5.6a5.5 5.5 0 1 0 0 8.4" fill="none" stroke="var(--mark-ink)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="27" cy="10" r="1" fill="var(--mark-ink)" />
  </svg>;
}

export default function Header() {
  const { pathname } = useRouter();
  const { theme, toggleTheme } = useTheme();

  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="brand" aria-current={pathname === "/" ? "page" : undefined}>
        <Monogram /> <span>{site.name}</span>
      </Link>
      <nav aria-label="Primary navigation">
        {navigation.map(({ label, path, alternate }) => {
          const active = pathname === path || pathname.startsWith(`${path}/`) ||
            (alternate && pathname.startsWith(alternate));
          return <Link key={path} href={path} aria-current={active ? (pathname === path ? "page" : "location") : undefined}>{label}</Link>;
        })}
      </nav>
      <div className="header-tools">
        <a href={site.github} className="icon-control header-github" aria-label="GitHub profile"><Github size={19} /></a>
        <button className="icon-control theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          <Moon className="theme-moon" size={18} aria-hidden="true" /><Sun className="theme-sun" size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>;
}
