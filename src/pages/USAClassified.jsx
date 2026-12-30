import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/usaClassifiedSites";
const page = {
  slug: "usa-classified", name: "USA Classified", location: "the United States", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified USA Classified Sites List`,
  introduction: "US classified sites and local marketplaces help individuals and businesses post offers for products, services, jobs, rentals, and other listings. Platforms differ by city, category, and audience. Confirm location coverage, account requirements, fees, and moderation before you publish.",
  articleSections: [
    { heading: "Choose a Local US Market", paragraphs: ["Many services organize posts by city or ZIP code. Select the area where the item, property, job, or service is actually available, and review the category rules before creating an account or ad."] },
    { heading: "Make the Listing Clear and Safe", paragraphs: ["Describe the condition, price, location, and contact method accurately. Follow the marketplace's safety guidance, avoid sharing unnecessary personal information, and remove a post after the offer ends."] },
    { heading: "Final Thoughts", paragraphs: ["Use a platform that matches the local audience and type of listing. Free basic posts and optional paid placement vary by category; neither guarantees enquiries or visibility."] },
  ], verifiedClassifiedSites,
};
export default function USAClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
