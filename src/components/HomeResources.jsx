import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ResourceCategoryGrid from "./ResourceCategoryGrid";

function HomeResources() {
  return (
    <section className="khazana-category-section home-resource-section">
      <div className="khazana-section-heading">
        <span className="khazana-eyebrow">SEOHUB RESOURCES</span>
        <h2>Explore SEO Resources</h2>
        <p>
          Explore our collection of SEO submission platforms, directories,
          business listings, and other useful resources.
        </p>
      </div>

      <ResourceCategoryGrid />

      <div className="khazana-all-resources">
        <Link to="/resources">
          View All Resources <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
}

export default HomeResources;
