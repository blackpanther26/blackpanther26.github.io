import Layout from "../../components/layout";
import Date from "../../components/date";
import { BackLink, PageIntro } from "../../components/editorial";
import { getAllPostIds, getPostData } from "../../lib/posts";

export default function Post({ post }) {
  async function copyCode(event) {
    const button = event.target.closest("button[data-copy-code]");
    if (!button) return;
    const block = button.closest(".article-code");
    const status = block.querySelector("[role=status]");
    try {
      await navigator.clipboard.writeText(block.querySelector("code").textContent);
      status.textContent = "Copied";
    } catch {
      status.textContent = "Select the code to copy it.";
    }
  }

  return <Layout title={post.title} path={`/posts/${post.id}`} description={post.description || post.title} published={post.date} type="article">
    <article className="detail-page article-page">
      <BackLink href="/blogs">Writing</BackLink>
      <PageIntro title={post.title} />
      <p className="article-meta mono"><Date dateString={post.date} /> <span aria-hidden="true">·</span> {post.minutes} min read</p>
      <div className="article-reading">
        <div className="article-body">
          {post.headings.length > 2 && <details className="article-contents">
            <summary>On this page</summary>
            <nav aria-label="Article contents">{post.headings.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}</nav>
          </details>}
          {/* Markdown comes from the repository and raw HTML is disabled in the parser. */}
          <div onClick={copyCode} dangerouslySetInnerHTML={{ __html: post.contentHtml }} />
        </div>
        {post.headings.length > 2 && <aside className="contents">
          <nav aria-label="Article contents"><h2>On this page</h2>
            {post.headings.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
          </nav>
        </aside>}
      </div>
    </article>
  </Layout>;
}

export function getStaticPaths() {
  return { paths: getAllPostIds(), fallback: false };
}

export async function getStaticProps({ params }) {
  return { props: { post: await getPostData(params.id) } };
}
