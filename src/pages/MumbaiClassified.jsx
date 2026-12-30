import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/mumbaiClassifiedSites";

export default function MumbaiClassified({ category }) {
  return <ClassifiedLocationPage category={category} page={{
    slug: "mumbai-classified", name: "Mumbai Classified", location: "Mumbai and the Mumbai Metropolitan Region", published: "January 9, 2026", verifiedClassifiedSites,
    introduction: "Mumbai classified websites help individuals, sellers, businesses, property owners, employers, and service providers promote products and services to audiences in Mumbai and the Mumbai Metropolitan Region. Relevant listings cover property, jobs, vehicles, services, and local offers, and can support local visibility, product promotion, and referral discovery.",
  }} />;
}
