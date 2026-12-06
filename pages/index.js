import Link from "next/link";
import Layout from "../components/layout";
import { site } from "../content/site";
import { projects } from "../content/projects";
import { publications } from "../content/publications";
import { getSortedPostsData } from "../lib/posts";

export default function Home({ posts }) {
  const paper = publications.find((publication) => publication.featured);
  const featuredProjects = projects.filter((project) => project.featured);

  return <Layout description={site.education}>
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title">Hi, I’m {site.firstName}.</h1>
      <p>{site.education}</p>
    </section>

    <section className="home-section" id="selected-projects" aria-labelledby="featured-projects">
      <h2 id="featured-projects">Selected projects</h2>
      <ul className="home-list">
        {featuredProjects.map(({ slug, title }) => <li key={slug}><Link href={`/projects/${slug}`}>{title}</Link></li>)}
      </ul>
    </section>

    {paper && <section className="home-section" aria-labelledby="featured-publication">
      <h2 id="featured-publication">Research</h2>
      <p><Link href="/research">{paper.title}</Link></p>
      <p className="publication-venue">{paper.venue}</p>
    </section>}

    {posts.length > 0 && <section className="home-section" aria-labelledby="recent-writing">
      <h2 id="recent-writing">Writing</h2>
      <ul className="home-list">
        {posts.map(({ id, title }) => <li key={id}><Link href={`/posts/${id}`}>{title}</Link></li>)}
      </ul>
    </section>}
  </Layout>;
}

export function getStaticProps() {
  const posts = getSortedPostsData().slice(0, 3).map(({ id, title }) => ({ id, title }));
  return { props: { posts } };
}
