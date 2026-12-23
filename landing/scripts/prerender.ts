import { readFile, rm, writeFile } from "node:fs/promises";

const pages = [
  { language: "es", htmlPath: "dist/index.html" },
  { language: "en", htmlPath: "dist/en/index.html" },
];

const serverBuildFolder = "dist-ssr";
const emptyRoot = '<div id="root"></div>';

const rendererUrl = new URL(
  `../${serverBuildFolder}/renderPage.js`,
  import.meta.url,
);
const { renderPage } = await import(rendererUrl.href);

for (const { language, htmlPath } of pages) {
  const emptyHtml = await readFile(htmlPath, "utf8");

  if (!emptyHtml.includes(emptyRoot)) {
    throw new Error(`${htmlPath} does not contain ${emptyRoot}`);
  }

  const completeHtml = emptyHtml.replace(
    emptyRoot,
    () => `<div id="root">${renderPage(language)}</div>`,
  );

  await writeFile(htmlPath, completeHtml);
  console.log(`Prerendered ${htmlPath}`);
}

await rm(serverBuildFolder, { recursive: true });
