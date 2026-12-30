import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/southAfricaClassifiedSites";
const page = {
  slug: "south-africa-classified", name: "South Africa Classified", location: "South Africa", published: "January 9, 2026", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified South Africa Classified Sites List 2026`,
  introduction: "South African classified websites and marketplaces can help people and businesses promote products, services, vehicles, property, jobs, and local offers. Platforms differ in their supported categories, locations, costs, registration, and review process. Check current rules and choose a site that reaches the audience relevant to your listing.",
  verifiedClassifiedSites,
};
export default function SouthAfricaClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
