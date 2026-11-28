import Link from "next/link";
import { useRouter } from "next/router";
import { Moon, Snowflake, Sun } from "lucide-react";
import { useTheme } from "../contexts/ThemeContext";
import { site } from "../content/site";

const navigation = [
  { label: "Projects", path: "/projects" },
  { label: "Research", path: "/research" },
  { label: "Writing", path: "/blogs", alternate: "/posts/" },
  { label: "About", path: "/about" },
];

export default function Header() {
  const { pathname } = useRouter();
  const { theme, toggleTheme } = useTheme();

  return <header className="site-header">
    <div className="shell header-inner">
      <Link href="/" className="brand" aria-current={pathname === "/" ? "page" : undefined}>
        <Snowflake className="brand-mark" aria-hidden="true" /> <span>{site.name}</span>
      </Link>
      <nav aria-label="Primary navigation">
        {navigation.map(({ label, path, alternate }) => {
          const active = pathname === path || pathname.startsWith(`${path}/`) ||
            (alternate && pathname.startsWith(alternate));
          return <Link key={path} href={path} aria-current={active ? (pathname === path ? "page" : "location") : undefined}>{label}</Link>;
        })}
      </nav>
      <div className="header-tools">
        <button className="icon-control theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          <Moon className="theme-moon" size={18} aria-hidden="true" /><Sun className="theme-sun" size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  </header>;
}
