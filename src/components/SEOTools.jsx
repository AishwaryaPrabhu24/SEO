
import {
  FileText,
  Type,
  Search,
  Heading,
  Link as LinkIcon,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const tools = [
  {
    name: "Word Counter",
    description: "Count words in your content easily.",
    icon: FileText,
    path: "/tools/word-counter",
  },
  {
    name: "Character Counter",
    description: "Check the total characters in your text.",
    icon: Type,
    path: "/tools/character-counter",
  },
  {
    name: "Meta Description Checker",
    description: "Check your meta description length.",
    icon: Search,
    path: "/tools/meta-checker",
  },
  {
    name: "Title Length Checker",
    description: "Check your SEO title length.",
    icon: Heading,
    path: "/tools/title-checker",
  },
  {
    name: "URL Encoder / Decoder",
    description: "Encode or decode URL text.",
    icon: LinkIcon,
    path: "/tools/url-encoder",
  },
  {
    name: "Multiple URL Opener",
    description: "Open multiple website URLs together.",
    icon: ExternalLink,
    path: "/tools/multiple-url-opener",
  },
];

function SEOTools({ isPage = false, animateOnScroll = false }) {
  const reveal = useScrollReveal(animateOnScroll);
  return (
    <section className={`seo-tools-section${isPage ? " seo-tools-page" : ""}`}>
      <div className="seo-tools-container">

        <div className="section-heading">
          <span className="section-label">
            FREE ONLINE TOOLS
          </span>

          <h1>Free SEO Tools</h1>

          <p>
            Use our free tools to simplify your daily
            SEO and content optimization tasks.
          </p>
        </div>

        <div ref={reveal.ref} className={`seo-tools-grid ${reveal.className}`}>
          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                to={tool.path}
                className="seo-tool-card"
                key={tool.name}
              >
                <div className="seo-tool-icon">
                  <Icon size={27} />
                </div>

                <h3>{tool.name}</h3>

                <p>{tool.description}</p>

                <span>Use Tool →</span>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default SEOTools;
