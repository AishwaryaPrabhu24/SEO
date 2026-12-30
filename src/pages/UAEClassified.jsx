import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/uaeClassifiedSites";
const page = {
  slug: "uae-dubai-classified", name: "UAE / Dubai Classified", location: "the United Arab Emirates, including Dubai", pageSize: 25, searchOnChange: true, showSinglePagePagination: true,
  title: `Top ${verifiedClassifiedSites.length} Verified UAE / Dubai Classified and Niche Listing Platforms`,
  introduction: "UAE and Dubai classified services cover local goods, vehicles, property, jobs, business offers, and services. Platforms may be UAE-wide, emirate-specific, or niche job and property services. Confirm the correct city, category, fees, account requirements, and approval process before submitting a listing.",
  articleSections: [
    { heading: "Select an Emirate and Listing Category", paragraphs: ["A Dubai post may not serve the same audience as an Abu Dhabi or Sharjah listing. Use the platform's location selector and choose a category that matches the offer; this list labels the employment platform separately from general classifieds."] },
    { heading: "Posting a Useful UAE Advertisement", paragraphs: ["Give clear location, price, availability, and contact details. Check whether identity or account verification is needed and whether a standard ad is free or a promotion incurs a fee."] },
    { heading: "Final Thoughts", paragraphs: ["Relevant local platforms can help people discover an offer, but no listing guarantees leads, traffic, or search visibility. Review current terms and keep published details accurate."] },
  ], verifiedClassifiedSites,
};
export default function UAEClassified({ category }) { return <ClassifiedLocationPage category={category} page={page} />; }
