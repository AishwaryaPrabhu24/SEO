
import { useState } from "react";
import { Mail, ArrowRight } from "lucide-react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="newsletter-section" id="newsletter">
      <div className="newsletter-container">

        <div className="newsletter-icon">
          <Mail size={28} />
        </div>

        <h2>Stay Updated with SEO Khazana</h2>

        <p>
          Get the latest SEO tips, backlink resources, and
          digital marketing insights delivered to your inbox.
        </p>

        <form className="newsletter-form" onSubmit={handleSubscribe}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setMessage("");
            }}
            aria-label="Email address"
          />

          <button type="submit">
            Subscribe <ArrowRight size={17} />
          </button>
        </form>

        {message && (
          <p className="newsletter-message" role="status">
            {message}
          </p>
        )}

        <span className="newsletter-note">
          No spam. Unsubscribe anytime.
        </span>

      </div>
    </section>
  );
}

export default Newsletter;
