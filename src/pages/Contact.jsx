import { useState } from "react";
import { LoaderCircle, Mail, MessageCircle, Send } from "lucide-react";

const CONTACT_EMAIL = "aishu240106@gmail.com";
const SUCCESS_MESSAGE = "Thank you for contacting SEOHub! Your message has been submitted successfully. We will get back to you soon.";
const FAILURE_MESSAGE = "Sorry, your message could not be sent. Please try again later.";
const NETWORK_MESSAGE = "We couldn't reach the contact service. Please try again later.";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    if (status.message) setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      let response;
      try {
        response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
      } catch {
        setStatus({ type: "error", message: NETWORK_MESSAGE });
        return;
      }

      let result;
      try {
        result = await response.json();
      } catch {
        result = null;
      }
      if (!response.ok || result?.ok !== true) {
        setStatus({
          type: "error",
          message: typeof result?.error === "string" ? result.error : FAILURE_MESSAGE,
        });
        return;
      }
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
      setStatus({ type: "success", message: SUCCESS_MESSAGE });
    } catch {
      setStatus({ type: "error", message: FAILURE_MESSAGE });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-heading">
        <span className="section-label">CONTACT SEOHUB</span>
        <h1>How can we help?</h1>
        <p>Send a question, share feedback, or tell us about a resource we should know.</p>
      </section>

      <section className="contact-layout" aria-label="Contact SEOHub">
        <aside className="contact-info">
          <div className="contact-info-icon"><MessageCircle size={23} /></div>
          <h2>Get in touch</h2>
          <p>We welcome questions and suggestions about SEOHub.</p>

          <div className="contact-email-card">
            <Mail size={19} aria-hidden="true" />
            <div>
              <span>Email us</span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
          <p className="contact-note">Your message is sent securely through our contact form.</p>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <div className="contact-form-row">
            <label>
              Full name
              <input name="name" value={form.name} onChange={updateField} autoComplete="name" maxLength="120" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" maxLength="254" required />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" value={form.subject} onChange={updateField} maxLength="160" required />
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={updateField} rows="5" maxLength="5000" required />
          </label>
          <div className="contact-honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this field empty</label>
            <input id="contact-website" name="website" value={form.website} onChange={updateField} tabIndex="-1" autoComplete="off" />
          </div>
          <div className="contact-submit-row">
            <button type="submit" disabled={submitting} aria-busy={submitting}>
              {submitting ? <LoaderCircle size={16} className="contact-spinner" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
              {submitting ? "Sending…" : "Send message"}
            </button>
            {status.message && <p className={`contact-status contact-status-${status.type}`} role={status.type === "error" ? "alert" : "status"} aria-live="polite">{status.message}</p>}
          </div>
        </form>
      </section>
    </main>
  );
}

export default Contact;
