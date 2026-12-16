import { mkdir, readFile, writeFile } from "node:fs/promises";

const pages = { home: "Home", education: "Education", research: "Research", websites: "Websites", "short-bio": "Short Bio", search: "Search" };
const source = await readFile("dist/index.html", "utf8");
const meta = '<meta name="site-root" content="./" />';
await writeFile("dist/index.html", source.replace("</head>", `  ${meta}\n  </head>`));
await writeFile("dist/.nojekyll", "");

await Promise.all(Object.entries(pages).map(async ([slug, title]) => {
  const output = source
    .replace(/(src|href)="\.\//g, '$1="../')
    .replace("</head>", `  ${meta.replace('./', '../')}\n  </head>`)
    .replace("<title>Prof. Gu’s Home Page", `<title>${title} | Prof. Gu’s Home Page`)
    .replace('property="og:title" content="Prof. Gu’s Home Page', `property="og:title" content="${title} | Prof. Gu’s Home Page`);
  await mkdir(`dist/${slug}`, { recursive: true });
  await writeFile(`dist/${slug}/index.html`, output);
}));
