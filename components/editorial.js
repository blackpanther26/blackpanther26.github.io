import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { site } from "../content/site";
import Date from "./date";

export function PageIntro({ label, title, children }) {
  return <header className="page-intro">
    {label && <p className="eyebrow">{label}</p>}
    <h1>{title}</h1>
    {children && <p className="lede">{children}</p>}
  </header>;
}

export function BackLink({ href, children }) {
  return <Link href={href} className="back-link"><ChevronLeft size={17} aria-hidden="true" />{children}</Link>;
}

export function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>;
}

export function ProjectList({ items }) {
  return <div className="project-list">
    {items.map((project) => {
      const links = project.links?.filter(({ preview }) => preview) ?? [];
      return <article className="project-entry" key={project.slug}>
        <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
        {project.listingSummary && <p>{project.listingSummary}</p>}
        <p className="project-meta">{project.category} · {project.technologies.join(", ")}</p>
        {links.length > 0 && <div className="actions project-links">
          {links.map(({ label, url }) => <a href={url} key={url}>{label}</a>)}
        </div>}
      </article>;
    })}
  </div>;
}

export function AuthorLine({ authors }) {
  return <p className="authors">{authors.map((author, index) => <span key={author}>
    {author === site.name ? <strong>{author}</strong> : author}{index < authors.length - 1 ? ", " : ""}
  </span>)}</p>;
}

export function WritingList({ posts }) {
  return <div className="writing-list">
    {posts.map((post) => <article key={post.id} className="writing-item">
      <h2><Link href={`/posts/${post.id}`}>{post.title}</Link></h2>
      <p className="writing-date"><Date dateString={post.date} /> · {post.minutes} min read</p>
    </article>)}
  </div>;
}
