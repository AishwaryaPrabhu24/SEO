
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Rocket,
  ChartNoAxesColumnIncreasing,
  Link as LinkIcon,
  Settings,
  Target,
} from "lucide-react";

function Hero() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const popularSearches = [
    "Backlinks",
    "Directory Submission",
    "SEO Tools",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const query = search.trim();

    if (query) {
      navigate(`/resources?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/resources");
    }
  };

  const handlePopularSearch = (value) => {
    setSearch(value);
    navigate(`/resources?search=${encodeURIComponent(value)}`);
  };

  return (
    <section className="hero">
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>

      <div className="hero-container">

        {/* HERO CONTENT */}
        <div className="hero-content">

          <div className="hero-badge">
            <Rocket size={15} />
            Your Complete SEO Resource Hub
          </div>

          <h1>
            Discover the Best
            <br />
            <span>SEO</span> Resources
          </h1>

          <p>
            Find quality backlink sites, powerful SEO tools,
            and practical guides to grow your website and
            improve your online visibility.
          </p>

          {/* SEARCH */}
          <form className="hero-search" onSubmit={handleSubmit}>
            <Search size={20} />

            <input
              type="text"
              placeholder="Search for SEO resources..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search SEO resources"
            />

            <button type="submit">
              Search
            </button>
          </form>

          {/* POPULAR SEARCHES */}
          <div className="popular-searches">
            <strong>Popular Searches:</strong>

            {popularSearches.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => handlePopularSearch(item)}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* HERO VISUAL */}
        <div className="hero-visual">

          <div className="visual-circle"></div>

          {/* FLOATING ICONS */}
          <div className="floating-icon chart-icon">
            <ChartNoAxesColumnIncreasing size={32} />
          </div>

          <div className="floating-icon link-icon">
            <LinkIcon size={30} />
          </div>

          <div className="floating-icon settings-icon">
            <Settings size={30} />
          </div>

          {/* LAPTOP */}
          <div className="seo-laptop">
            <div className="laptop-screen">

              <div className="screen-content">

                <div className="seo-target">
                  <Target size={65} />
                </div>

                <h2>SEO</h2>

                <p>Grow Your Website</p>

                <div className="chart-bars">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>

            </div>

            <div className="laptop-base"></div>
          </div>

          {/* FLOATING LABEL */}
          <div className="hero-floating-card">
            <span className="hero-card-dot"></span>
            <div>
              <strong>SEO Growth</strong>
              <small>Build your online presence</small>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
