
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

const categories = [
  { name: "Directory Submission", description: "List your website in directories to help people discover your business." },
  { name: "Social Bookmarking", description: "Share useful pages and help more readers find your content." },
  { name: "Article Submission", description: "Publish helpful articles to share your expertise and reach new readers." },
  { name: "Guest Posting", description: "Contribute useful content to relevant websites in your field." },
  { name: "Business Listing", description: "Keep your business details visible across online listings." },
  { name: "Profile Creation", description: "Create professional profiles on websites relevant to your work." },
  { name: "Forum Submission", description: "Join relevant discussions and share helpful answers with communities." },
  { name: "Image Submission", description: "Share original visuals with people searching for related content." },
  { name: "Video Submission", description: "Publish videos to introduce your ideas to a wider audience." },
];

function Categories({ animateOnScroll = false }) {
  const reveal = useScrollReveal(animateOnScroll);

  return (
    <section className="categories-section">
      <div className="categories-container">

        <div className="section-heading">
          <span className="section-label">EXPLORE RESOURCES</span>
          <h2>Explore SEO Categories</h2>
          <p>
            Discover useful SEO resources and platforms
            to improve your website visibility.
          </p>
        </div>

        <div ref={reveal.ref} className={`categories-grid ${reveal.className}`}>
          {categories.map((category) => {
            const categorySlug = category.name
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-|-$/g, "");

            return (
              <div className="category-card" key={category.name}>
                <h3>{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <Link className="category-link" to={`/categories/${categorySlug}`}>Read More →</Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Categories;
