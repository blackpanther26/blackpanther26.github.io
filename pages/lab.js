import Layout from "../components/layout";
import { PageIntro } from "../components/editorial";
import { experiments } from "../content/site";

export default function Lab() {
  return <Layout title="Lab" path="/lab" description="Small technical experiments by Priyanshu Chahal.">
    <PageIntro title="Lab">Small experiments and interactive demos.</PageIntro>
    <div className="detail-prose">{experiments.map(({ title, description, url }) =>
      <section key={title}><h2><a href={url}>{title}</a></h2><p>{description}</p></section>,
    )}</div>
  </Layout>;
}

export function getStaticProps() {
  return experiments.length ? { props: {} } : { notFound: true };
}
