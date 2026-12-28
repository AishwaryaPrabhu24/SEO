
import { articles } from "../data/articles";
import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../hooks/useScrollReveal";

function BlogSection({ animateOnScroll = false }) {
  const reveal = useScrollReveal(animateOnScroll);
  return (
    <section className="blog-section" id="blog">
      <div className="blog-container">

        <div className="blog-heading">
          <span className="section-tag">LATEST ARTICLES</span>
          <h2>SEO Tips & Insights</h2>
          <p>
            Explore useful SEO guides, strategies, and tips
            to improve your website's search visibility.
          </p>
        </div>

        <div ref={reveal.ref} className={`blog-grid ${reveal.className}`}>
          {articles.map((article) => (
            <article className="blog-card" key={article.id}>

              <img
                className="blog-card-image"
                src={article.image}
                alt={`Illustration for ${article.title}`}
              />

              <div className="blog-card-content">
                <span className="blog-category">
                  {article.category}
                </span>

                <h3>{article.title}</h3>

                <p>{article.description}</p>

                <div className="blog-meta">
                  <span>{article.date}</span>
                  <span>
                    <Clock size={14} />
                    {article.readTime}
                  </span>
                </div>

                <Link to={`/blog/${article.id}`} className="blog-read-more">
                  Read More <ArrowRight size={16} />
                </Link>
              </div>

            </article>
          ))}
        </div>

        <div className="blog-button">
          <a href="#blog">Explore All Articles</a>
        </div>

      </div>
    </section>
  );
}

export default BlogSection;
