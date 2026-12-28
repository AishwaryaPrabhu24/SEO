import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";

const CONTACT_EMAIL = "info@seohub.com";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General question", message: "" });

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `${form.topic} — SEO Hub`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <main className="contact-page">
      <section className="contact-heading">
        <span className="section-label">CONTACT SEO HUB</span>
        <h1>How can we help?</h1>
        <p>Send a question, share feedback, or tell us about a resource we should know.</p>
      </section>

      <section className="contact-layout" aria-label="Contact SEO Hub">
        <aside className="contact-info">
          <div className="contact-info-icon"><MessageCircle size={23} /></div>
          <h2>Get in touch</h2>
          <p>We welcome questions and suggestions about SEO Hub.</p>

          <div className="contact-email-card">
            <Mail size={19} />
            <div>
              <span>Email us</span>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </div>
          </div>
          <p className="contact-note">Use the form and it will open a message in your email app.</p>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send us a message</h2>
          <div className="contact-form-row">
            <label>
              Your name
              <input name="name" value={form.name} onChange={updateField} autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" value={form.email} onChange={updateField} autoComplete="email" required />
            </label>
          </div>
          <label>
            Topic
            <select name="topic" value={form.topic} onChange={updateField}>
              <option>General question</option>
              <option>SEO resource suggestion</option>
              <option>Website feedback</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={updateField} rows="5" required />
          </label>
          <button type="submit"><Send size={16} /> Send message</button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
