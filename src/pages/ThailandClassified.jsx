import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/thailandClassifiedSites";
const page = {
  slug: "thailand-classified", name: "Thailand Classified", location: "Thailand", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified Thailand Classified Sites List`,
  introduction: "Thailand classified sites and marketplaces can help residents, businesses, and expatriates publish offers for products, property, vehicles, jobs, services, and other local listings. Choose platforms that clearly support Thailand and your category, then check posting rules, fees, account checks, and moderation.",
  articleSections: [
    { heading: "Finding the Right Thailand Listing Audience", paragraphs: ["Thailand platforms vary from broad marketplaces to services focused on expatriates, property, vehicles, or education. Set the correct province or city and consider whether Thai, English, or both languages are suitable for the intended audience."] },
    { heading: "Tips for Posting in Thailand", paragraphs: ["State the location and price clearly, use current photographs, and explain how a buyer or customer can follow up. Complete required phone or account checks and do not post the same offer repeatedly across unrelated categories."] },
    { heading: "Final Thoughts", paragraphs: ["Useful local listings depend on fit and accuracy. Check each service's current submission process and do not treat a listing as a guaranteed source of leads or search ranking changes."] },
  ], verifiedClassifiedSites,
};
export default function ThailandClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
