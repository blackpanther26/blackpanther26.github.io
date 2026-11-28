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

export function ProjectGrid({ items }) {
  return <div className="project-grid">
    {items.map((project) => <article className="project-card" key={project.slug}>
      {(project.visual || project.image) && <Link href={`/projects/${project.slug}`} className="project-visual-link" aria-label={`${project.title} case study`}>
        <ProjectArt type={project.visual} image={project.image} />
      </Link>}
      <div className="project-card-copy">
        <p className="eyebrow">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.summary}</p>
        <Tags items={project.technologies} />
        <div className="project-card-links">
          {project.links?.filter(({ preview }) => preview).map(({ label, url }) => <a className="text-link" href={url} key={url}>{label}</a>)}
        </div>
      </div>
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
      <div className="mono writing-date"><Date dateString={post.date} /><span>{post.minutes} min read</span></div>
      <div><Heading><Link href={`/posts/${post.id}`}>{post.title}</Link></Heading>{post.description && <p>{post.description}</p>}</div>
    </article>)}
  </div>;
}
