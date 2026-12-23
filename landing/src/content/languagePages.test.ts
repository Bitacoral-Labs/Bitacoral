import { expect, test } from "vitest";
import englishHtml from "../../en/index.html?raw";
import spanishHtml from "../../index.html?raw";
import { languagePages } from "./languagePages";

test("each title is the same as the one in its HTML file", () => {
  expect(spanishHtml).toContain(`<title>${languagePages.es.title}</title>`);
  expect(englishHtml).toContain(`<title>${languagePages.en.title}</title>`);
});
