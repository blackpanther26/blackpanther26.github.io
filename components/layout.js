import Head from "next/head";
import Header from "./header";
import Footer from "./footer";
import { site } from "../content/site";

export default function Layout({ children, title, description, path = "/", type = "website", published, noIndex = false }) {
  const pageTitle = title ? `${title} · ${site.name}` : `${site.name} · Developer`;
  const canonical = `${site.url}${path}`;
  const preview = `${site.url}/social-card.png`;

  return <>
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      {!noIndex && <link rel="canonical" href={canonical} />}
      {noIndex && <meta name="robots" content="noindex" />}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={preview} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${site.name}, developer and Mathematics and Computing student`} />
      <meta name="twitter:card" content="summary_large_image" />
      {published && <meta property="article:published_time" content={published} />}
    </Head>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main className="shell main" id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
  </>;
}
