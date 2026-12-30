import ResourceCategoryGrid from "../components/ResourceCategoryGrid";
import "../App.css";

function Resources() {
  return (
    <main className="khazana-resources-page">
      <section className="khazana-category-section">
        <div className="khazana-section-heading">
          <span className="khazana-eyebrow">SEO KHAZANA RESOURCES</span>
          <h1>Explore All SEO Resources</h1>
          <p>
            Choose a category to explore its available resources and submission
            lists.
          </p>
        </div>

        <ResourceCategoryGrid />
      </section>
    </main>
  );
}

export default Resources;
