import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/belgiumClassifiedSites";

export default function BelgiumClassified({ category }) {
  return <ClassifiedLocationPage category={category} page={{
    slug: "belgium-classified", name: "Belgium Classified", location: "Belgium", published: "January 10, 2026", verifiedClassifiedSites,
    introduction: "Belgium classified websites help individuals, sellers, businesses, and service providers promote products, services, properties, jobs, and local advertisements to audiences in Belgium. Relevant listings may support local visibility, business promotion, customer reach, and referral discovery.",
  }} />;
}
