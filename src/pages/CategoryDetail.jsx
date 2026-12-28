import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { resources } from "../data/resources";
import { seoCategoryDetails } from "../data/seoCategoryDetails";

function CategoryDetail() {
  const { categorySlug } = useParams();
  const category = seoCategoryDetails[categorySlug];
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    setCompleted([]);
  }, [categorySlug]);

  if (!category) {
    return (
      <main className="category-detail-page">
        <div className="category-detail-container category-not-found">
          <h1>Category not found</h1>
          <p>Choose a category from the SEO categories page.</p>
          <Link to="/categories">Back to SEO categories</Link>
        </div>
      </main>
    );
  }

  const relatedResources = resources.filter(
    (resource) => resource.category === category.name
  );
  const progress = Math.round((completed.length / category.workflow.length) * 100);

  const toggleChecklistItem = (index) => {
    setCompleted((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  return (
    <main className="category-detail-page">
      <div className="category-detail-container">
        <Link to="/categories" className="category-back-link">
          <ArrowLeft size={16} /> All SEO categories
        </Link>

        <header className="category-detail-heading">
          <span className="section-label">SEO CATEGORY GUIDE</span>
          <h1>{category.name}</h1>
          <p>{category.summary}</p>
        </header>

        <section className="category-detail-overview">
          <span className="section-label">OVERVIEW</span>
          <h2>What it is and how to approach it</h2>
          <p>{category.overview}</p>
          <div className="category-detail-tip">
            <strong>Helpful tip</strong>
            <p>{category.tip}</p>
          </div>
        </section>

        <section className="category-checklist" aria-labelledby="category-checklist-title">
          <div className="category-checklist-heading">
            <div>
              <span className="section-label">HOW IT WORKS</span>
              <h2 id="category-checklist-title">Follow the workflow</h2>
            </div>
            <span className="category-progress-count">
              {completed.length} of {category.workflow.length} steps done
            </span>
          </div>
          <div className="category-progress-track" aria-label={`${progress}% complete`}>
            <div className="category-progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <ul>
            {category.workflow.map((step, index) => {
              const isComplete = completed.includes(index);
              return (
                <li key={step.title} className={isComplete ? "complete" : ""}>
                  <label>
                    <input
                      type="checkbox"
                      checked={isComplete}
                      onChange={() => toggleChecklistItem(index)}
                    />
                    <span className="category-checkmark"><Check size={15} /></span>
                    <span className="category-workflow-copy">
                      <strong><span className="category-step-number">{String(index + 1).padStart(2, "0")}</span>{step.title}</strong>
                      <span>{step.description}</span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="category-related-resources">
          <div className="category-related-heading">
            <div>
              <span className="section-label">KEEP EXPLORING</span>
              <h2>Related resources</h2>
            </div>
            <Link to="/resources">Browse all resources <ExternalLink size={15} /></Link>
          </div>
          {relatedResources.length ? (
            <div className="category-related-list">
              {relatedResources.map((resource) => (
                <article key={resource.id}>
                  <div>
                    <h3>{resource.name}</h3>
                    <p>{resource.description}</p>
                  </div>
                  <span className={`cost-badge ${resource.cost === "Free" ? "free" : "paid"}`}>
                    {resource.cost}
                  </span>
                </article>
              ))}
            </div>
          ) : (
            <p className="category-empty-resources">
              There are no resources listed in this category yet. Browse all resources to explore what is available.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}

export default CategoryDetail;
