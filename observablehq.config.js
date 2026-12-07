// See https://observablehq.com/framework/config for documentation.
import { existsSync, readFileSync } from "node:fs";

// Framework drops front matter keys it doesn't know (such as `description`
// and `image`) before calling `head`, so read them from the page source.
function previewFields(path) {
  const file = `src${path === "/" ? "/index" : path}.md`;
  if (!existsSync(file)) return {};
  const frontMatter = readFileSync(file, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const field = (key) => frontMatter.match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1].trim().replace(/^["']|["']$/g, "");
  return { description: field("description"), image: field("image") };
}

export default {
  // The app’s title; used in the sidebar and webpage titles.
  title: "Joe Smith",

  // The pages and sections in the sidebar. If you don’t specify this option,
  // all pages will be listed in alphabetical order. Listing pages explicitly
  // lets you organize them into sections and have unlisted pages.
  // pages: [
  //   {
  //     name: "Examples",
  //     pages: [
  //       {name: "Dashboard", path: "/example-dashboard"},
  //       {name: "Report", path: "/example-report"}
  //     ]
  //   }
  // ],

  // Content to add to the head of the page, e.g. for a favicon:
  // Link previews: a page can set `description` and `image` in its front
  // matter. Images live in /static and are copied to the site root by
  // `npm run build`, so they have a fixed URL (Framework hashes the names of
  // the files it copies, and doesn't copy files only used in <meta> tags).
  head: ({title, path}) => {
    const site = "https://jsdataviz.github.io";
    const data = previewFields(path);
    const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const tags = [
      `<link rel="icon" href="observable.png" type="image/png" sizes="32x32">`,
      `<meta property="og:type" content="${path === "/index" ? "website" : "article"}">`,
      `<meta property="og:url" content="${site}${path === "/index" ? "/" : path}">`,
      `<meta property="og:title" content="${esc(title ?? "Joe Smith")}">`,
    ];
    if (data.description) {
      tags.push(`<meta name="description" content="${esc(data.description)}">`);
      tags.push(`<meta property="og:description" content="${esc(data.description)}">`);
    }
    if (data.image) {
      tags.push(`<meta property="og:image" content="${site}/${esc(data.image)}">`);
      tags.push(`<meta property="og:image:width" content="1200">`);
      tags.push(`<meta property="og:image:height" content="630">`);
      tags.push(`<meta name="twitter:card" content="summary_large_image">`);
    }
    return tags.join("\n");
  },

  // The path to the source root.
  root: "src",

  // Some additional configuration options and their defaults:
  // theme: "default", // try "light", "dark", "slate", etc.
  // header: "", // what to show in the header (HTML)
  // footer: "Built with Observable.", // what to show in the footer (HTML)
  // sidebar: true, // whether to show the sidebar
  // toc: true, // whether to show the table of contents
  // pager: true, // whether to show previous & next links in the footer
  // output: "dist", // path to the output root for build
  // search: true, // activate search
  // linkify: true, // convert URLs in Markdown to links
  // typographer: false, // smart quotes and other typographic improvements
  // cleanUrls: true, // drop .html from URLs
};
