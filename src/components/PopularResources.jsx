
import { useState } from "react";
import { ExternalLink, Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { resources } from "../data/resources";
import { useScrollReveal } from "../hooks/useScrollReveal";

function PopularResources({ animateOnScroll = false }) {
  const reveal = useScrollReveal(animateOnScroll);
  const navigate = useNavigate();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(resources.map((resource) => resource.category))];

  const filteredResources = resources.filter((resource) => {
    const query = search.trim().toLowerCase();
    const matchesSearch = [
      resource.name,
      resource.description,
      resource.category,
      resource.linkType,
      resource.cost,
    ].some((value) => value.toLowerCase().includes(query));

    const matchesCategory =
      selectedCategory === "All" ||
      resource.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleViewAll = () => {
    setSearch("");
    setSelectedCategory("All");

    if (location.pathname !== "/resources") {
      navigate("/resources");
      return;
    }

    document.querySelector(".resources-grid")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section className="resources-section">
      <div className="resources-container">

        <div className="section-heading">
          <span className="section-label">
            DISCOVER RESOURCES
          </span>

          <h2>Popular SEO Resources</h2>

          <p>
            Explore useful platforms for website promotion,
            content sharing and SEO activities.
          </p>
        </div>

        <div className="resource-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search SEO resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="resource-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              type="button"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="resource-results-count" aria-live="polite">
          Showing {filteredResources.length} of {resources.length} resources
        </p>

        <div ref={reveal.ref} className={`resources-grid ${reveal.className}`}>
          {filteredResources.length > 0 ? (
            filteredResources.map((resource, index) => (
              <div className="resource-card" key={`${resource.id}-${index}`}>

                <div className="resource-card-top">
                  <h3>{resource.name}</h3>

                  <span className={
                    resource.cost === "Free"
                      ? "cost-badge free"
                      : "cost-badge paid"
                  }>
                    {resource.cost}
                  </span>
                </div>

                <p>{resource.description}</p>

                <div className="resource-tags">
                  <span className="resource-category">
                    {resource.category}
                  </span>

                  <span className="link-type">
                    {resource.linkType}
                  </span>
                </div>

                <div className="resource-card-bottom">
                  {resource.url ? (
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-btn"
                    >
                      Visit Website
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <button className="visit-btn" disabled>
                      URL coming soon
                    </button>
                  )}
                </div>

              </div>
            ))
          ) : (
            <div className="no-resources">
              <h3>No resources found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </div>

        <div className="view-all-container">
          <button className="view-all-btn" type="button" onClick={handleViewAll}>
            View All Resources →
          </button>
        </div>

      </div>
    </section>
  );
}

export default PopularResources;
