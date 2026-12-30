import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/bangaloreClassifiedSites";

export default function BangaloreClassified({ category }) {
  return <ClassifiedLocationPage category={category} page={{
    slug: "bangalore-classified", name: "Bangalore Classified", location: "Bangalore and surrounding areas", published: "January 9, 2026", verifiedClassifiedSites,
    introduction: "Bangalore classified websites help individuals and businesses promote products, services, properties, jobs, vehicles, and local advertisements across Bangalore and nearby areas. Location-relevant listings may support local visibility, customer reach, business promotion, and referral discovery.",
  }} />;
}
