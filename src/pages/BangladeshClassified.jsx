import ClassifiedLocationPage from "./ClassifiedLocationPage";
import { verifiedClassifiedSites } from "../data/bangladeshClassifiedSites";

export default function BangladeshClassified({ category }) {
  return <ClassifiedLocationPage category={category} page={{
    slug: "bangladesh-classified", name: "Bangladesh Classified", location: "Bangladesh", published: "January 10, 2026", verifiedClassifiedSites,
    introduction: "Bangladesh classified websites help individuals and businesses advertise products, services, properties, jobs, vehicles, and other listings to audiences throughout Bangladesh. Relevant local platforms can support business promotion, customer reach, and referral discovery.",
  }} />;
}
