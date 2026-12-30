import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/swedenClassifiedSites";
const page = {
  slug: "sweden-classified", name: "Sweden Classified", location: "Sweden", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified Sweden Classified Sites List`,
  introduction: "Sweden's classified sites and marketplaces can help people and businesses promote products, property, services, education offers, and local opportunities. Choose a platform that serves the relevant Swedish city and listing category; posting fees, account checks, and review rules vary.",
  articleSections: [
    { heading: "Choosing a Swedish Classified Platform", paragraphs: ["Some services are nationwide marketplaces, while others focus on education or local community ads. Check whether a platform supports your Swedish location, whether the listing is intended for private or business users, and whether its current terms permit your category."] },
    { heading: "Writing an Effective Sweden Listing", paragraphs: ["Use an accurate Swedish city or region, a clear description, and current contact details. When useful, write in Swedish or the language expected by the audience, and state price and delivery or collection terms plainly."] },
    { heading: "Final Thoughts", paragraphs: ["A relevant, well-maintained listing can help people find an offer. Review the platform rules and avoid duplicate or misleading posts; no listing guarantees traffic or search visibility."] },
  ], verifiedClassifiedSites,
};
export default function SwedenClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
