import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/spainClassifiedSites";
const page = {
  slug: "spain-classified", name: "Spain Classified", location: "Spain", published: "January 9, 2026", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified Spain Classified Sites List 2026`,
  introduction: "Classified websites and marketplaces can help people and businesses in Spain promote products, services, property, vehicles, jobs, and local offers. Some platforms cover many categories while others focus on a specific marketplace. Confirm Spain coverage, listing eligibility, pricing, registration, and moderation directly with each service.",
  verifiedClassifiedSites,
};
export default function SpainClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
