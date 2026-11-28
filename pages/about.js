import Layout from "../components/layout";
import { PageIntro } from "../components/editorial";
import { site } from "../content/site";

export default function About() {
  return <Layout title="About" path="/about" description="About Priyanshu Chahal, a developer and Mathematics and Computing student at IIT Roorkee.">
    <div className="detail-page">
      <PageIntro label="About" title={site.name} />
      <div className="about-grid">
        <div className="detail-prose">{site.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        <aside className="about-aside">
          <p className="eyebrow">Education</p>
          <h2>{site.institution}</h2>
          <p>{site.degree}</p>
          <p className="eyebrow">Find me</p>
          <div className="actions"><a href={site.github} className="text-link">GitHub</a><a href={`mailto:${site.email}`} className="text-link">Email</a>
            {site.resume && <a className="text-link" href={site.resume}>Résumé</a>}</div>
        </aside>
      </div>
      {site.experience.length > 0 && <section className="about-section"><h2>Technical involvement</h2>
        {site.experience.map((entry) => <article className="experience" key={entry.name}>
          <p className="eyebrow">{entry.role}</p>
          <h3>{entry.url ? <a href={entry.url}>{entry.name}</a> : entry.name}</h3>
          <p>{entry.description}</p>
        </article>)}
      </section>}
      <section className="about-section"><h2>What I’m exploring</h2><p>{site.now}</p>
        <ul className="interest-list">{site.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </section>
    </div>
  </Layout>;
}
