import Link from "next/link";
import Layout from "../../components/layout";
import { BackLink, PageIntro, Tags } from "../../components/editorial";
import { ProjectArt, ProjectDemo } from "../../components/visuals";
import { projects } from "../../content/projects";

export default function Project({ project }) {
  const hasDemo = project.visual === "vectors" || project.visual === "attention";
  return <Layout title={project.title} path={`/projects/${project.slug}`} description={project.summary}>
    <div className="detail-page">
      <BackLink href="/projects">All projects</BackLink>
      <PageIntro label={project.category} title={project.title}>{project.summary}</PageIntro>
      <div className="detail-meta">
        <p className="mono">{[project.ownership, project.status].filter(Boolean).join(" / ")}</p>
        <Tags items={project.technologies} />
      </div>
      {(project.links?.length > 0 || project.relatedPublication) && <div className="actions detail-actions">
        {project.links?.map(({ url, label }, index) => <a href={url} key={url} className={`button${index === 0 ? " button-primary" : ""}`}>{label}</a>)}
        {project.relatedPublication && <Link href={project.relatedPublication} className="button">Related paper</Link>}
      </div>}
      {(project.image || (project.visual && !hasDemo)) && <ProjectArt type={project.visual} image={project.image} />}
      {hasDemo && <ProjectDemo type={project.visual} />}
      <div className="detail-prose">
        {project.sections.map(({ title, body }) => <section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        {project.results?.length > 0 && <section><h2>Results</h2><ul>{project.results.map((result) => <li key={result}>{result}</li>)}</ul></section>}
        {project.contributions?.length > 0 && <section><h2>My contributions</h2><ul>{project.contributions.map((entry) => <li key={entry}>{entry}</li>)}</ul></section>}
      </div>
    </div>
  </Layout>;
}

export function getStaticPaths() {
  return { paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { project: projects.find(({ slug }) => slug === params.slug) } };
}
