import Link from "next/link";
import Layout from "../components/layout";
import { AuthorLine, ProjectList, SectionHeader, WritingList } from "../components/editorial";
import { WaveFigure } from "../components/visuals";
import { site } from "../content/site";
import { projects } from "../content/projects";
import { publications } from "../content/publications";
import { getSortedPostsData } from "../lib/posts";

export default function Home({ posts }) {
  const paper = publications.find((publication) => publication.featured);

  return <Layout description={`${site.education} ${site.intro}`}>
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title">Hi, I’m {site.firstName}.</h1>
        <p>{site.education} {site.intro}</p>
        <div className="actions hero-links">
          <a href={site.github}>GitHub</a>
          {site.resume && <a href={site.resume}>Résumé</a>}
        </div>
      </div>
      <WaveFigure />
    </section>

    {paper && <section className="home-section" aria-labelledby="featured-publication">
      <h2 id="featured-publication">Research</h2>
      <article className="home-paper">
        <h3><Link href="/research">{paper.title}</Link></h3>
        <AuthorLine authors={paper.authors} />
        <p className="publication-venue">{paper.venue} · {paper.status}</p>
        <p className="publication-summary">{paper.summary}</p>
        <div className="actions paper-links">
          <a href={paper.pdf}>PDF</a>
          <a href={paper.arxiv}>arXiv</a>
          <a href={paper.openReview}>OpenReview</a>
        </div>
      </article>
    </section>}

    <section className="home-section" id="selected-projects">
      <SectionHeader title="Selected projects" link="/projects" label="All projects" />
      <ProjectList items={projects.filter((project) => project.featured)} heading="h3" />
    </section>

    <section className="home-section">
      <h2>Currently exploring</h2>
      <p className="now-note">{site.now}</p>
    </section>

    {posts.length > 0 && <section className="home-section">
      <SectionHeader title="Writing" link="/blogs" label="All posts" />
      <WritingList posts={posts} heading="h3" />
    </section>}
  </Layout>;
}

export function getStaticProps() {
  return { props: { posts: getSortedPostsData().slice(0, 3) } };
}
