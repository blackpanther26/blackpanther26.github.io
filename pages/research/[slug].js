import PublicationPage from "../../components/publication-page";
import { publications } from "../../content/publications";

export default function Publication({ publication }) {
  const primary = publications.find((paper) => paper.featured) || publications[0];
  const path = publication.slug === primary.slug ? "/research" : `/research/${publication.slug}`;
  return <PublicationPage publication={publication} path={path} />;
}

export function getStaticPaths() {
  return { paths: publications.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { publication: publications.find(({ slug }) => slug === params.slug) } };
}
