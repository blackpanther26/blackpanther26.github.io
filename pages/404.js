import Link from "next/link";
import Layout from "../components/layout";
import { PageIntro } from "../components/editorial";

export default function NotFound() {
  return <Layout title="Page not found" path="/404" description="This page could not be found." noIndex>
    <PageIntro title="Page not found">The address may have changed.</PageIntro>
    <Link href="/" className="button button-primary">Go home</Link>
  </Layout>;
}
