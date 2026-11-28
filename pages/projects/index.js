import { useState } from "react";
import Layout from "../../components/layout";
import { PageIntro, ProjectList } from "../../components/editorial";
import { projects } from "../../content/projects";

const categories = ["All projects", ...new Set(projects.map((project) => project.category))];

export default function Projects() {
  const [category, setCategory] = useState(categories[0]);
  const items = category === categories[0] ? projects : projects.filter((project) => project.category === category);

  return <Layout title="Projects" path="/projects" description="Software projects by Priyanshu Chahal, including a vector database, backend applications, and model implementations.">
    <PageIntro title="Projects">Software I’ve built and codebases I’ve contributed to, from a Rust vector database to different ways of implementing the same lending workflow.</PageIntro>
    <div className="category-filter" role="group" aria-label="Filter by project category">
      {categories.map((item) => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
    </div>
    <p className="sr-only" role="status">{items.length} {items.length === 1 ? "project" : "projects"}</p>
    <ProjectList items={items} illustrated />
  </Layout>;
}
