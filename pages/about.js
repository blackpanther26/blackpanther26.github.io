import Layout from "../components/layout";
import { PageIntro } from "../components/editorial";
import { site } from "../content/site";

export default function About() {
  return <Layout title="About" path="/about" description={site.about}>
    <div className="detail-page">
      <PageIntro title="About" />
      <p>{site.about}</p>
      {site.resume && <p><a href={site.resume}>Résumé</a></p>}

      {site.experience.length > 0 && <section className="about-section">
        <h2>Experience</h2>
        {site.experience.map((entry) => <article className="experience" key={entry.name}>
          <h3>{entry.url ? <a href={entry.url}>{entry.name}</a> : entry.name}</h3>
          <p>{entry.description}</p>
        </article>)}
      </section>}

      <section className="about-section">
        <h2>Interests</h2>
        <ul className="interest-list">{site.interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </section>
    </div>
  </Layout>;
}
