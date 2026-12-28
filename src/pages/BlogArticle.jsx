import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import { articles } from "../data/articles";

function BlogArticle() {
  const { articleId } = useParams();
  const article = articles.find((item) => String(item.id) === articleId);

  if (!article) {
    return (
      <main className="article-page">
        <div className="article-container article-not-found">
          <h1>Article not found</h1>
          <p>Choose an article from the SEO blog.</p>
          <Link to="/blog">Back to SEO articles</Link>
        </div>
      </main>
    );
  }

  const relatedArticles = articles.filter((item) => item.id !== article.id);

  return (
    <main className="article-page">
      <article className="article-container">
        <Link to="/blog" className="article-back-link">
          <ArrowLeft size={16} /> All articles
        </Link>

        <header className="article-header">
          <img className="article-hero-image" src={article.image} alt={`Illustration for ${article.title}`} />
          <span className="blog-category">{article.category}</span>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
          <div className="article-meta">
            <span>{article.date}</span>
            <span><Clock size={15} /> {article.readTime}</span>
          </div>
        </header>

        <div className="article-body">
          {article.content.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>

        <section className="article-related">
          <h2>Keep learning</h2>
          <div className="article-related-grid">
            {relatedArticles.map((related) => (
              <Link to={`/blog/${related.id}`} className="article-related-card" key={related.id}>
                <span className="blog-category">{related.category}</span>
                <h3>{related.title}</h3>
                <p>{related.description}</p>
                <span className="article-related-read">Read article →</span>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}

export default BlogArticle;
