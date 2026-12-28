import seoBasicsImage from "../assets/blog/seo-basics.svg";
import linkBuildingImage from "../assets/blog/link-building.svg";
import keywordResearchImage from "../assets/blog/keyword-research.svg";
import technicalSeoImage from "../assets/blog/technical-seo.svg";
import contentSeoImage from "../assets/blog/content-seo.svg";
import localSeoImage from "../assets/blog/local-seo.svg";

export const articles = [
  {
    id: 1,
    title: "What Is SEO and How Does It Work?",
    description:
      "Learn the basics of Search Engine Optimization and how it helps websites improve their visibility on search engines.",
    category: "SEO Basics",
    date: "December 10, 2026",
    readTime: "5 min read",
    image: seoBasicsImage,
    url: "#",
    content: [
      {
        heading: "What SEO means",
        paragraphs: [
          "Search engine optimization (SEO) is the work of making a website easier for people and search engines to understand. It includes useful content, clear page structure, and a site that works well on different devices.",
        ],
      },
      {
        heading: "How search works",
        paragraphs: [
          "Search engines discover pages by crawling links and sitemaps, then store information about eligible pages in an index. When someone searches, systems select and order results that appear relevant and useful for that query.",
          "SEO helps make your pages accessible and clear. It cannot guarantee that a page will be indexed or appear in a particular position.",
        ],
      },
      {
        heading: "A practical place to start",
        paragraphs: [
          "Choose a real question your audience has, create a page that answers it well, use a clear title and headings, and make sure the page can be reached through your site. Review the page over time and update it when the information changes.",
        ],
      },
      {
        heading: "The main parts of SEO",
        paragraphs: [
          "Content and on-page SEO help readers understand what a page offers. Technical SEO helps search engines access and interpret the site. Off-page signals include references from other sites and reputation built beyond your own pages.",
          "These areas work together. A technically accessible page still needs to answer a useful question, and a strong article is easier to find when it is linked clearly from the rest of the site.",
        ],
      },
      {
        heading: "How to review progress",
        paragraphs: [
          "Use analytics and search performance tools to see which pages attract impressions, visits, and useful actions. Compare trends over time, then investigate pages that need clearer content, better internal links, or technical fixes.",
          "Treat SEO as ongoing improvement. Search results can change, and no single change guarantees a ranking or a particular amount of traffic.",
        ],
      },
    ],
  },
  {
    id: 2,
    title: "10 Effective Link Building Strategies",
    description:
      "Explore practical link-building techniques to improve website authority and build a strong backlink profile.",
    category: "Link Building",
    date: "December 12, 2026",
    readTime: "7 min read",
    image: linkBuildingImage,
    url: "#",
    content: [
      {
        heading: "What link building involves",
        paragraphs: [
          "Link building is earning relevant references from other websites. A useful link can help readers find a source, tool, or explanation that supports what they are reading.",
          "The strongest approach starts with something worth referencing: original research, a practical resource, expert commentary, or genuinely useful content.",
        ],
      },
      {
        heading: "Strategies built around value",
        paragraphs: [
          "Create resources that answer common questions in your field. Share original findings with publishers who cover the topic. Contribute expertise to relevant articles and communities, and contact site owners only when your page is a good fit for their readers.",
          "If another site mentions your brand without linking, you can politely ask whether a source link would help readers. Treat the request as optional and respect the editor's decision.",
        ],
      },
      {
        heading: "Evaluate opportunities carefully",
        paragraphs: [
          "Look for topical relevance, real editorial standards, and an audience that could benefit from your work. Avoid automated link schemes, paid links intended to pass ranking credit, and low-quality directories created mainly to host links.",
        ],
      },
      {
        heading: "Build relationships, not a link list",
        paragraphs: [
          "A useful outreach message explains why a resource fits the reader and gives the publisher enough context to make their own decision. Keep outreach personal, accurate, and easy to decline.",
          "Track the pages you shared, who you contacted, and the outcome. This helps you avoid sending repeated pitches and lets you focus on work that earns genuine attention.",
        ],
      },
    ],
  },
  {
    id: 3,
    title: "How to Find the Right Keywords",
    description:
      "Discover how keyword research helps you understand your audience and create content that matches search intent.",
    category: "Keyword Research",
    date: "December 15, 2026",
    readTime: "6 min read",
    image: keywordResearchImage,
    url: "#",
    content: [
      {
        heading: "Start with your audience",
        paragraphs: [
          "Keyword research is a way to learn the language people use when looking for information, products, or services. Begin with the topics your site can answer well and list the questions customers commonly ask.",
        ],
      },
      {
        heading: "Understand intent",
        paragraphs: [
          "A short phrase can mean different things. Look at the wording and the kinds of results shown to understand whether the searcher wants an explanation, a comparison, a specific website, or a product.",
          "Group related phrases by the need they represent instead of creating a separate page for every small wording variation.",
        ],
      },
      {
        heading: "Turn research into useful pages",
        paragraphs: [
          "Map each topic to the page that best answers it. Write a clear title, cover the important questions naturally, and organize the page so readers can find the answer. Revisit the page when your offer, audience, or information changes.",
        ],
      },
      {
        heading: "Prioritize the opportunities",
        paragraphs: [
          "Consider how closely a topic matches your audience, whether your site can provide a helpful answer, and how much work the page needs. Search volume can be one input, but it should not replace relevance or usefulness.",
          "A focused page that answers a specific need can be more appropriate than a broad page trying to cover many unrelated phrases.",
        ],
      },
      {
        heading: "Review and improve",
        paragraphs: [
          "After publishing, check whether the page is being discovered and whether visitors find what they expected. Use those observations to refine the title, structure, internal links, or coverage of the topic.",
          "Avoid forcing keywords into every heading. Write naturally, and use related language where it helps explain the subject.",
        ],
      },
    ],
  },
  {
    id: 4,
    title: "A Practical Technical SEO Checklist",
    description: "Work through crawl access, page speed, mobile usability, and structured site basics with a clear technical SEO checklist.",
    category: "Technical SEO",
    date: "December 18, 2026",
    readTime: "8 min read",
    image: technicalSeoImage,
    content: [
      { heading: "Make important pages discoverable", paragraphs: [
        "Start by checking that your important pages can be reached through normal links on your site. Keep the navigation clear, use descriptive anchor text, and avoid leaving useful pages isolated.",
        "An XML sitemap can help search engines discover canonical URLs. Keep it current and submit it through the search engine tools you use.",
      ] },
      { heading: "Review crawling and indexing", paragraphs: [
        "Check robots directives, canonical tags, and page status codes so they match your intentions. A page blocked from crawling or marked noindex will not behave like a page you want indexed.",
        "Use URL inspection and crawl reports to investigate examples. Fix the underlying template or linking issue when the same problem affects many pages.",
      ] },
      { heading: "Improve mobile experience and speed", paragraphs: [
        "Test the site on a phone as well as desktop. Content, controls, and navigation should remain usable at small widths, with no sideways scrolling or hard-to-tap links.",
        "Compress oversized images, remove unnecessary scripts, and check real user performance data. Make changes in small steps so you can see which improvements help.",
      ] },
      { heading: "Keep a repeatable review routine", paragraphs: [
        "Record the issue, affected URLs, owner, and date fixed. Recheck important templates after releases and review search performance for unexpected drops or indexing changes.",
      ] },
    ],
  },
  {
    id: 5,
    title: "How to Optimize Content for Search and Readers",
    description: "Build focused pages with useful answers, clear headings, helpful links, and a natural path to the next step.",
    category: "Content SEO",
    date: "December 20, 2026",
    readTime: "6 min read",
    image: contentSeoImage,
    content: [
      { heading: "Give every page a clear purpose", paragraphs: [
        "Decide who the page is for and what they should understand or do after reading. A focused purpose helps you choose what to include and what belongs on a separate page.",
        "Review the questions people ask before drafting. Use those questions to shape the outline, then answer them in plain language with details that are specific to your experience.",
      ] },
      { heading: "Make the page easy to scan", paragraphs: [
        "Use a descriptive title, a short introduction, and headings that explain the sections below them. Break up long passages and use lists when readers need to compare steps or options.",
        "Add images, examples, or tables when they make an idea easier to understand. Give meaningful images concise alternative text.",
      ] },
      { heading: "Connect related information", paragraphs: [
        "Link to relevant pages on your site where a reader may want more detail. Descriptive link text tells people what they can expect and helps search engines understand how your pages relate.",
        "Check that links still work and that the destination adds value. Avoid adding links only to repeat a keyword phrase.",
      ] },
      { heading: "Refresh content with care", paragraphs: [
        "Update facts, screenshots, and recommendations when they change. Keep a visible publication or update date when it helps readers judge freshness, and remove claims you can no longer support.",
      ] },
    ],
  },
  {
    id: 6,
    title: "Local SEO: Help Nearby Customers Find You",
    description: "Improve local discovery with accurate business details, useful location pages, and a thoughtful review process.",
    category: "Local SEO",
    date: "December 22, 2026",
    readTime: "7 min read",
    image: localSeoImage,
    content: [
      { heading: "Keep your business information accurate", paragraphs: [
        "Use the same real business name, address, phone number, and hours wherever customers find you. Update holiday hours and contact details promptly so people are not sent to outdated information.",
        "Complete the business profile that applies to your organization and choose categories that describe your actual services. Add current photos and explain what customers can expect.",
      ] },
      { heading: "Create genuinely useful location pages", paragraphs: [
        "If you serve multiple places, make each location page useful on its own. Include relevant services, access details, local contact information, and original information about serving that area.",
        "Avoid publishing many near-identical pages that only swap a place name. A page should help someone make a real decision or visit.",
      ] },
      { heading: "Earn and respond to reviews", paragraphs: [
        "Invite customers to share honest feedback through a consistent, policy-compliant process. Do not offer rewards for positive reviews or pressure customers to change what they wrote.",
        "Reply calmly and specifically. Thank customers for useful feedback, address concerns, and offer an appropriate way to continue the conversation privately.",
      ] },
      { heading: "Measure local results", paragraphs: [
        "Track calls, direction requests, bookings, and visits that matter to your business. Review these alongside search impressions and website visits to understand whether local discovery is leading to useful actions.",
      ] },
    ],
  },
];
