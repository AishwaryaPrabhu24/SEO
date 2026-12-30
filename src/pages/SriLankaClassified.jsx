import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/sriLankaClassifiedSites";
const page = {
  slug: "sri-lanka-classified", name: "Sri Lanka Classified", location: "Sri Lanka", published: "January 9, 2026", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified Sri Lanka Classified Sites List 2026`,
  introduction: "Sri Lankan classified websites can help individuals and businesses advertise products, services, property, jobs, vehicles, and other relevant listings. Local marketplaces and specialist portals may connect advertisers with people browsing in Sri Lanka. Check each platform's location coverage, category rules, fees, account requirements, and approval process before publishing.",
  articleSections: [
    { heading: "Introduction to Classified Advertising in Sri Lanka", paragraphs: ["A classified listing presents an offer in a category and location so interested people can review its details and contact the advertiser. Specialist property and education sites serve narrower needs and are labeled accordingly in the list."] },
    { heading: "Benefits of Classified Advertising", paragraphs: ["Relevant listings can improve visibility among local audiences, support product and service promotion, and create another way for people to discover an offer. Results depend on the platform and listing and are not guaranteed."] },
    { heading: "Tips for Promoting Products and Services", items: ["Choose a category and Sri Lankan location that match the offer.", "Use an accurate headline, current details, and genuine photos.", "Check fees and account or verification requirements before submission.", "Follow moderation rules and update or remove expired offers."] },
    { heading: "Final Thoughts", paragraphs: ["Select an active platform that serves the right category and location. Verify its current submission rules and focus on useful, accurate listings."] },
  ], verifiedClassifiedSites,
};
export default function SriLankaClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
