import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { site } from "../content/site";
import { ProjectArt } from "./visuals";
import Date from "./date";

export function SectionHeader({ title, link, label }) {
  return <div className="section-heading"><h2>{title}</h2>{link && <Link href={link} className="text-link">{label}</Link>}</div>;
}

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

export function ProjectList({ items, heading: Heading = "h2", illustrated = false }) {
  return <div className="project-list">
    {items.map((project) => <article className="project-entry" key={project.slug}>
      <div>
        <Heading><Link href={`/projects/${project.slug}`}>{project.title}</Link></Heading>
        <p>{project.summary}</p>
        <p className="project-meta">{project.category} · {project.technologies.join(", ")}</p>
        {illustrated && project.links?.some(({ preview }) => preview) && <div className="actions project-links">
          {project.links.filter(({ preview }) => preview).map(({ label, url }) => <a href={url} key={url}>{label}</a>)}
        </div>}
      </div>
      {illustrated && (project.visual || project.image) && <ProjectArt type={project.visual} image={project.image} />}
    </article>)}
  </div>;
}

export function AuthorLine({ authors }) {
  return <p className="authors">{authors.map((author, index) => <span key={author}>
    {author === site.name ? <strong>{author}</strong> : author}{index < authors.length - 1 ? ", " : ""}
  </span>)}</p>;
}

export function WritingList({ posts, heading: Heading = "h2" }) {
  return <div className="writing-list">
    {posts.map((post) => <article key={post.id} className="writing-item">
      <Heading><Link href={`/posts/${post.id}`}>{post.title}</Link></Heading>
      <p className="writing-date"><Date dateString={post.date} /> · {post.minutes} min read</p>
      {post.description && <p>{post.description}</p>}
    </article>)}
  </div>;
}
