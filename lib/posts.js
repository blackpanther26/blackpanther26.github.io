import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import rehypeStringify from "rehype-stringify";
import { writingMetadata } from "../content/writing";

const postsDirectory = path.join(process.cwd(), "posts");
const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

function markdownFiles() {
  return fs.readdirSync(postsDirectory, { withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith(".md"))
    .map((file) => file.name.slice(0, -3));
}

function readPost(id) {
  const file = fs.readFileSync(path.join(postsDirectory, `${id}.md`), "utf8");
  const { content, data } = matter(file);
  const words = content.match(/[\p{L}\p{N}]+/gu)?.length || 0;
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
  return { content, metadata: { ...writingMetadata[id], ...data, id, date, minutes: Math.max(1, Math.ceil(words / 230)) } };
}

export function getSortedPostsData() {
  return markdownFiles().map((id) => readPost(id).metadata)
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export function getAllPostIds() {
  return markdownFiles().map((id) => ({ params: { id } }));
}

const element = (tagName, properties, children) => ({ type: "element", tagName, properties, children });
const text = (value) => ({ type: "text", value });

function plainText(node) {
  return node.type === "text" ? node.value : (node.children || []).map(plainText).join("");
}

function decorateHeadings(headings) {
  return (tree) => {
    const used = new Set();

    function decorate(parent) {
      parent.children?.forEach((node, index) => {
        if (node.type !== "element") return;
        if (/^h[1-6]$/.test(node.tagName)) {
          const title = plainText(node);
          const slug = title.normalize("NFKD").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
          let id = slug;
          for (let suffix = 2; used.has(id); suffix += 1) id = `${slug}-${suffix}`;
          used.add(id);
          node.properties.id = id;
          const level = Number(node.tagName.slice(1));
          if (level === 2) headings.push({ id, title });
          node.children.push(element("a", { href: `#${id}`, className: ["heading-anchor"], ariaLabel: `Link to ${title}` }, [text("#")]));
        }
        decorate(node);
      });
    }
    decorate(tree);
  };
}

function decorateArticle() {
  return (tree) => {
    function decorate(parent) {
      parent.children?.forEach((node, index) => {
        if (node.type !== "element") return;
        if (node.children.some((child) => child.tagName === "math" && child.properties.display === "block")) {
          parent.children[index] = element("div", { className: ["math-scroll"], tabIndex: 0, role: "region", ariaLabel: "Displayed equation" }, [node]);
        }
        if (node.tagName === "img") {
          node.properties.loading = "lazy";
          node.properties.decoding = "async";
        }
        if (node.tagName === "table") {
          parent.children[index] = element("div", { className: ["table-scroll"], tabIndex: 0, role: "region", ariaLabel: "Scrollable table" }, [node]);
        }
        if (node.tagName === "pre" && node.children[0]?.tagName === "code") {
          node.properties.tabIndex = 0;
          parent.children[index] = element("div", { className: ["article-code"] }, [
            element("div", { className: ["code-toolbar"] }, [
              element("button", { type: "button", className: ["button", "button-small"], dataCopyCode: true }, [text("Copy code")]),
              element("span", { className: ["copy-status"], role: "status" }, []),
            ]),
            node,
          ]);
        }
        decorate(node);
      });
    }
    decorate(tree);
  };
}

export async function getPostData(id) {
  const { content, metadata } = readPost(id);
  const headings = [];
  const processed = await parser()
    .use(remarkRehype)
    .use(() => decorateHeadings(headings))
    .use(rehypeKatex, { output: "mathml" })
    .use(rehypeHighlight, { ignoreMissing: true })
    .use(decorateArticle)
    .use(rehypeStringify)
    .process(content);

  return { ...metadata, headings, contentHtml: String(processed) };
}
