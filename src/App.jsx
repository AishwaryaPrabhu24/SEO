
import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HomeResources from "./components/HomeResources";
import SEOTools from "./components/SEOTools";
import BlogSection from "./components/BlogSection";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";

import Resources from "./pages/Resources";
import ResourceCategory from "./pages/ResourceCategory";
import Tools from "./pages/Tools";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BlogArticle from "./pages/BlogArticle";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import AdvertiseWithUs from "./pages/AdvertiseWithUs";
import SubmitResource from "./pages/SubmitResource";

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
      <HomeResources />
      <SEOTools />
      <BlogSection />
      <Newsletter />
    </>
  );
}

function BlogPage() {
  return (
    <main className="inner-page blog-page">
      <BlogSection />
    </main>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* SEO RESOURCES */}
        <Route path="/resources" element={<Resources />} />

        <Route
          path="/resources/:categorySlug"
          element={<ResourceCategory />}
        />

        <Route
          path="/resources/:categorySlug/:subcategorySlug"
          element={<ResourceCategory />}
        />

        {/* BLOG */}
        <Route path="/blog" element={<BlogPage />} />

        <Route
          path="/blog/:articleId"
          element={<BlogArticle />}
        />

        {/* ABOUT */}
        <Route path="/about" element={<About />} />

        {/* CONTACT */}
        <Route path="/contact" element={<Contact />} />

        {/* LEGAL AND ADVERTISING */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/advertise-with-us" element={<AdvertiseWithUs />} />

        {/* SUBMIT RESOURCE */}
        <Route path="/submit-resource" element={<SubmitResource />} />

        {/* SEO TOOLS */}
        <Route path="/tools/*" element={<Tools />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
