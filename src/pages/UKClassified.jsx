import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/ukClassifiedSites";
const page = {
  slug: "uk-classified", name: "UK Classified", location: "the United Kingdom", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified UK Classified Submission Sites List`,
  introduction: "UK classified websites can help people and organisations list goods, property, services, jobs, pets, and regional offers. Some platforms cover the whole country while others serve a niche or local market. Check current listing eligibility, pricing, registration, and review requirements before posting.",
  articleSections: [
    { heading: "Reach the Right UK Region", paragraphs: ["Choose an accurate town, county, or postcode so local visitors can find the offer. A specialist platform such as an aquatics marketplace may be a better fit than a general classified site for a narrow category."] },
    { heading: "Effective UK Classified Practices", paragraphs: ["Use a specific headline, honest condition and price details, and recent images. Read the rules for private and business advertisers, including any category fees or paid boosts."] },
    { heading: "Final Thoughts", paragraphs: ["Compare local reach and category fit rather than posting everywhere. Keep the advert current and follow each platform's contact and moderation rules."] },
  ], verifiedClassifiedSites,
};
export default function UKClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
