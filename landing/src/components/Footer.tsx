import { repositoryUrl } from "../content/externalLinks";
import type { FooterContent } from "../content/landingContent";
import { sectionIds } from "../content/sectionIds";
import Logo from "./Logo";

type FooterProps = {
  content: FooterContent;
};

function Footer({ content }: FooterProps) {
  return (
    <footer className="flex flex-wrap items-center gap-x-8 gap-y-4 px-6 py-10">
      <Logo background="light" />
      <a href={`#${sectionIds.technology}`} className="py-3 font-medium">
        {content.technologyLinkText}
      </a>
      <a href={repositoryUrl} className="py-3 font-medium">
        GitHub
      </a>
      <p className="text-ink-muted md:ml-auto">{content.copyright}</p>
    </footer>
  );
}

export default Footer;
