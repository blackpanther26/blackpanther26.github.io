import Link from "next/link";
import { FileText, Github } from "lucide-react";
import Layout from "../components/layout";
import { AuthorLine, ProjectGrid, SectionHeader, WritingList } from "../components/editorial";
import { SurfaceFigure, TokenMark } from "../components/visuals";
import { site } from "../content/site";
import { projects } from "../content/projects";
import { publications } from "../content/publications";
import { getSortedPostsData } from "../lib/posts";

export default function Home({ posts }) {
  const paper = publications.find((publication) => publication.featured);
  return <Layout description={`${site.intro} ${site.education} Explore my projects, research, and writing.`}>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-role"><span aria-hidden="true" />{site.role}</p>
        <h1 id="hero-title">Hi, I’m<br /><em>{site.firstName}.</em></h1>
        <p className="hero-lead">{site.intro}</p>
        <p className="hero-detail">{site.education}</p>
        <div className="actions hero-actions">
          <Link className="button button-primary" href="#selected-projects">Explore projects</Link>
          <a className="button" href={site.github}><Github size={17} aria-hidden="true" /> GitHub</a>
          <Link className="text-link" href="/research">Research</Link>
          {site.resume && <a className="text-link" href={site.resume}>Résumé</a>}
        </div>
      </div>
      <SurfaceFigure />
    </section>

    {paper && <section className="home-section home-research" aria-labelledby="featured-publication">
      <div className="publication-feature">
        <div>
          <p className="eyebrow publication-kicker"><FileText size={15} aria-hidden="true" /> Featured publication</p>
          <h2 id="featured-publication"><Link href="/research">{paper.title}</Link></h2>
          <AuthorLine authors={paper.authors} />
          <p className="publication-venue">{paper.venue} <span aria-hidden="true">·</span> {paper.status}</p>
          <p className="publication-summary">{paper.summary}</p>
          <div className="actions paper-actions">
            <Link href="/research" className="button button-primary">Explore the research</Link>
            <a href={paper.pdf} className="button">Paper PDF</a>
            <a href={paper.arxiv} className="text-link">arXiv</a>
            <a href={paper.openReview} className="text-link">OpenReview</a>
          </div>
        </div>
        <div className="paper-visual"><TokenMark /></div>
      </div>
    </section>}

    <section className="home-section" id="selected-projects">
      <SectionHeader title="Selected projects" link="/projects" label="All projects" />
      <ProjectGrid items={projects.filter((project) => project.featured)} />
    </section>

    <section className="home-section now-panel">
      <h2>Currently exploring</h2>
      <div>
        <p>{site.now}</p>
        <ul className="interest-list">{site.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </div>
    </section>

    {posts.length > 0 && <section className="home-section">
      <SectionHeader title="Writing" link="/blogs" label="Writing archive" />
      <WritingList posts={posts} heading="h3" />
    </section>}
  </Layout>;
}

export function getStaticProps() {
  return { props: { posts: getSortedPostsData().slice(0, 3) } };
}
