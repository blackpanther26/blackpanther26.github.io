import Link from "next/link";
import { Download } from "lucide-react";
import Layout from "./layout";
import { AuthorLine, BackLink, PageIntro } from "./editorial";
import CopyButton from "./copy-button";
import { TokenDemo } from "./visuals";
import { projects } from "../content/projects";

export default function PublicationPage({ publication: paper, path, others = [] }) {
  const resources = [
    ["arXiv", paper.arxiv], ["OpenReview", paper.openReview], ["Workshop", paper.workshop],
    ["HTML paper", paper.fullText], ["Research code", paper.repository],
    ["DOI", paper.doi && `https://doi.org/${paper.doi}`],
  ];
  const related = projects.filter((project) => paper.relatedProjects?.includes(project.slug));

  return <Layout title={paper.title} path={path} description={paper.summary} type="article">
    <article className="detail-page research-page">
      {path !== "/research" && <BackLink href="/research">Research</BackLink>}
      <PageIntro label="Research & Publications" title={paper.title} />
      <AuthorLine authors={paper.authors} />
      <p className="research-venue">{paper.venue}</p>
      <p className="eyebrow research-status">{[paper.status, paper.role, paper.revision].filter(Boolean).join(" · ")}</p>
      <div className="actions detail-actions">
        <a href={paper.pdf} className="button button-primary"><Download size={18} aria-hidden="true" />Download paper PDF</a>
        {resources.filter(([, url]) => url).map(([label, url]) => <a href={url} className="text-link" key={label}>{label}</a>)}
      </div>

      <div className="research-reading">
        <div className="detail-prose">
          <section id="summary"><h2>Summary</h2><p>{paper.summary}</p>{paper.summaryDetail && <p>{paper.summaryDetail}</p>}</section>
          {paper.visualization === "prune-and-merge" && <TokenDemo />}
          {paper.methods?.length > 0 && <section id="method"><h2>Method & evaluation</h2>
            {paper.methods.map(({ title, body }) => <div className="method-step" key={title}><h3>{title}</h3><p>{body}</p></div>)}
          </section>}
          {paper.results && <section id="results">
            <h2>{paper.results.title || "Results"}</h2>
            <p>{paper.results.context}</p>
            <div className="table-scroll" tabIndex={0} role="region" aria-label="Scrollable results table"><table>
              <caption className="sr-only">{paper.results.caption}</caption>
              <thead><tr>{paper.results.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
              <tbody>{paper.results.rows.map(([method, ...values]) => <tr key={method}><th scope="row">{method}</th>{values.map((value, index) => <td key={paper.results.columns[index + 1]}>{value}</td>)}</tr>)}</tbody>
            </table></div>
            {paper.results.sources?.map(({ label, url }) => <a className="text-link" key={url} href={url}>{label}</a>)}
          </section>}
          {(paper.citation || paper.bibtex) && <section id="citation">
            <h2>Citation</h2>
            {paper.citation && <><p>{paper.citation}</p><CopyButton value={paper.citation} label="Copy citation" /></>}
            {paper.bibtex && <><h3>BibTeX</h3><div className="citation-box"><CopyButton value={paper.bibtex} label="Copy BibTeX" /><pre tabIndex={0}><code>{paper.bibtex}</code></pre></div></>}
          </section>}
          {related.length > 0 && <section><h2>Implementation</h2>
            {related.map(({ slug, title, summary }) => <div key={slug}><Link href={`/projects/${slug}`} className="text-link">{title}</Link><p>{summary}</p></div>)}
          </section>}
          {others.length > 0 && <section><h2>Other publications</h2><ul>
            {others.map(({ slug, title }) => <li key={slug}><Link href={`/research/${slug}`}>{title}</Link></li>)}
          </ul></section>}
        </div>
        <aside className="contents">
          <nav aria-label="Publication contents">
            <h2>On this page</h2>
            <a href="#summary">Summary</a>
            {paper.methods?.length > 0 && <a href="#method">Method & evaluation</a>}
            {paper.results && <a href="#results">Results</a>}
            {(paper.citation || paper.bibtex) && <a href="#citation">Citation</a>}
          </nav>
        </aside>
      </div>
    </article>
  </Layout>;
}
