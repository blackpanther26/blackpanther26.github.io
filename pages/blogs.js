import Layout from "../components/layout";
import { PageIntro, WritingList } from "../components/editorial";
import { getSortedPostsData } from "../lib/posts";

export default function Blogs({ posts }) {
  return <Layout title="Writing" path="/blogs" description="Technical writing by Priyanshu Chahal about software, mathematics, and model internals.">
    <PageIntro title="Writing">Notes on ideas I’ve wanted to understand well enough to explain.</PageIntro>
    <WritingList posts={posts} />
  </Layout>;
}

export function getStaticProps() {
  return { props: { posts: getSortedPostsData() } };
}
