import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import PopularResources from "./components/PopularResources";
import SEOTools from "./components/SEOTools";
import BlogSection from "./components/BlogSection";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import {
  BookOpen,
  ChartNoAxesColumnIncreasing,
  Layers3,
  Link as LinkIcon,
  Settings,
  Target,
  Wrench,
} from "lucide-react";

import Tools from "./pages/Tools";
import Contact from "./pages/Contact";
import CategoryDetail from "./pages/CategoryDetail";
import BlogArticle from "./pages/BlogArticle";

import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <PopularResources />
      <SEOTools />
      <BlogSection />
      <Newsletter />
    </>
  );
}

function ResourcesPage() {
  return (
    <main className="inner-page resources-page">
      <PopularResources />
    </main>
  );
}

function BlogPage() {
  return (
    <main className="inner-page blog-page">
      <BlogSection />
    </main>
  );
}

function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <span className="section-label">ABOUT SEO HUB</span>
            <h1>Learn SEO. Find your next step.</h1>
            <p>Explore trusted resources, simple tools, and practical guides to improve your website.</p>
            <div className="about-stats">
              <div><strong>9</strong><span>Categories</span></div>
              <div><strong>6</strong><span>Free tools</span></div>
              <div><strong>Free</strong><span>To explore</span></div>
            </div>
          </div>
          <div className="hero-visual about-hero-art" aria-hidden="true">
            <div className="visual-circle" />
            <div className="floating-icon chart-icon"><ChartNoAxesColumnIncreasing size={29} /></div>
            <div className="floating-icon link-icon"><LinkIcon size={27} /></div>
            <div className="floating-icon settings-icon"><Settings size={27} /></div>
            <div className="seo-laptop">
              <div className="laptop-screen">
                <div className="screen-content">
                  <div className="seo-target"><Target size={56} /></div>
                  <h2>SEO</h2>
                  <p>Grow Your Website</p>
                  <div className="chart-bars"><span /><span /><span /><span /><span /></div>
                </div>
              </div>
              <div className="laptop-base" />
            </div>
            <div className="about-visual-card about-visual-main">
              <div className="about-feature-icon"><Layers3 size={25} /></div>
              <strong>SEO, made clearer</strong>
              <span>Resources · Tools · Guides</span>
            </div>
            <div className="about-visual-card about-visual-small">
              <Wrench size={21} /> Free tools
            </div>
          </div>
        </div>
      </section>

      <section className="about-content">
        <div className="about-intro">
          <span className="section-label">WHAT WE DO</span>
          <h2>Everything you need to get started</h2>
          <p>SEO Hub brings the basics together so you can find help and take action.</p>
        </div>

        <div className="about-feature-grid">
          <article className="about-feature-card">
            <div className="about-feature-icon"><Layers3 size={24} /></div>
            <h3>Explore resources</h3>
            <p>Find directories, listings, and other SEO opportunities.</p>
          </article>
          <article className="about-feature-card">
            <div className="about-feature-icon"><Wrench size={24} /></div>
            <h3>Try free tools</h3>
            <p>Check content length and encode or decode URLs.</p>
          </article>
          <article className="about-feature-card">
            <div className="about-feature-icon"><BookOpen size={24} /></div>
            <h3>Learn as you go</h3>
            <p>Read useful guides and build your SEO knowledge.</p>
          </article>
        </div>
      </section>

      <section className="about-bottom">
        <article>
          <span className="section-label">OUR GOAL</span>
          <h2>Make SEO easier to act on.</h2>
          <p>We organize useful starting points for website owners, creators, and small teams.</p>
        </article>
        <article>
          <span className="section-label">HOW IT WORKS</span>
          <h2>Choose. Explore. Improve.</h2>
          <p>Pick a category or tool, follow the guidance, and apply what works for your site.</p>
        </article>
      </section>
    </main>
  );
}

function SubmitResourcePage() {
  return (
    <main className="inner-page">
      <h1>Submit a Resource</h1>
      <p>Resource submission form will be available here.</p>
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/categories" element={<main className="categories-page"><Categories /></main>} />
        <Route path="/categories/:categorySlug" element={<CategoryDetail />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:articleId" element={<BlogArticle />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/submit-resource" element={<SubmitResourcePage />} />
        <Route path="/tools/*" element={<Tools />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
