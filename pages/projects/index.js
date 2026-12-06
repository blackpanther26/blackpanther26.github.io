import Layout from "../../components/layout";
import { PageIntro, ProjectList } from "../../components/editorial";
import { projects } from "../../content/projects";

const listedProjects = projects.filter(({ listed }) => listed !== false);

export default function Projects() {
  return <Layout title="Projects" path="/projects" description="Software projects by Priyanshu Chahal, including a vector database, backend applications, and model implementations.">
    <PageIntro title="Projects" />
    <ProjectList items={listedProjects} />
  </Layout>;
}
