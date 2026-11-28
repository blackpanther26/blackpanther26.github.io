import PublicationPage from "../../components/publication-page";
import { publications } from "../../content/publications";

export default function Research({ publication, others }) {
  return <PublicationPage publication={publication} others={others} path="/research" />;
}

export function getStaticProps() {
  const publication = publications.find((paper) => paper.featured) || publications[0];
  const others = publications.filter((paper) => paper.slug !== publication.slug)
    .map(({ title, slug }) => ({ title, slug }));
  return { props: { publication, others } };
}
