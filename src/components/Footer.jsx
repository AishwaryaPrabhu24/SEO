
import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 160);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <footer className="footer-section" id="footer">

      <div className="footer-container">

        {/* Website Information */}
        <div className="footer-about">
          <h2>
            SEO <span>Khazana</span>
          </h2>

          <p>
            Your ultimate destination for SEO resources,
            backlink opportunities, free SEO tools, and
            digital marketing knowledge.
          </p>

          {/* Social Media Links */}
          <div className="footer-socials">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Instagram">◎</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="mailto:info@seokhazana.com" aria-label="Email">✉</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#categories">Categories</a>
          <a href="#resources">SEO Resources</a>
          <a href="#blog">Blog</a>
          <a href="/tools/word-counter">SEO Tools</a>
        </div>

        {/* SEO Resources */}
        <div className="footer-column">
          <h3>SEO Resources</h3>
          <a href="#categories">Directory Submission</a>
          <a href="#categories">Social Bookmarking</a>
          <a href="#categories">Guest Posting</a>
          <a href="#categories">Business Listing</a>
          <a href="#categories">Profile Creation</a>
        </div>

        {/* Useful Links */}
        <div className="footer-column">
          <h3>Useful Links</h3>
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms & Conditions</a>
          <a href="#newsletter">Newsletter</a>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} SEO Khazana.
          All Rights Reserved.
        </p>

        {showBackToTop && (
          <button
            type="button"
            className="back-to-top"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "smooth" })}
          >
            <ArrowUp size={21} aria-hidden="true" />
          </button>
        )}

      </div>

    </footer>
  );
}

export default Footer;
