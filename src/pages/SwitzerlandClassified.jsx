import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/switzerlandClassifiedSites";
const page = {
  slug: "switzerland-classified", name: "Switzerland Classified", location: "Switzerland", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified Switzerland Classified Sites List`,
  introduction: "Swiss classified websites and marketplaces cover local buying and selling, property, vehicles, jobs, and services. The country has several language regions, so select a platform and location that fit the audience for your listing. Current fees, account requirements, and moderation differ by service.",
  articleSections: [
    { heading: "Local Listings Across Switzerland", paragraphs: ["A Swiss nationwide marketplace can serve multiple cantons, while some classified services focus on French-speaking regions or a particular city. Check the site's active categories and coverage before posting."] },
    { heading: "Prepare a Useful Swiss Classified Ad", paragraphs: ["Include the canton or municipality, an accurate price in the applicable currency, and clear pickup, delivery, or service details. Use the language and category that local visitors are likely to understand."] },
    { heading: "Final Thoughts", paragraphs: ["Compare the platform's audience and terms with the type of offer. Keep listing details accurate and review any fees before publishing."] },
  ], verifiedClassifiedSites,
};
export default function SwitzerlandClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
