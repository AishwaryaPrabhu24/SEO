import { useState } from "react";
import "../legal-pages.css";

const listingTypes = [
  "Premium Sponsored Listing (Paid)",
  "Sponsored Listing (Paid)",
  "Free Listing",
];

const websiteCategories = [
  "Bookmarking Submission",
  "Directory Submission",
  "Article Submission",
  "Classified Listing",
  "Business Listing",
  "Guest Posting",
  "Other Categories",
];

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  mobile: "",
  whatsapp: "",
  listingType: "",
  websiteUrl: "",
  categories: [],
  message: "",
};

function SubmitResource() {
  const [form, setForm] = useState(emptyForm);
  const [categoryError, setCategoryError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
  };

  const toggleCategory = (category) => {
    setForm((current) => ({
      ...current,
      categories: current.categories.includes(category)
        ? current.categories.filter((item) => item !== category)
        : [...current.categories, category],
    }));
    setCategoryError(false);
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(false);

    const formElement = event.currentTarget;
    if (!formElement.checkValidity()) {
      formElement.reportValidity();
      return;
    }

    if (form.categories.length === 0) {
      setCategoryError(true);
      return;
    }

    // Backend/API integration can be added here. This form currently validates in the browser only.
    setForm(emptyForm);
    setCategoryError(false);
    setSubmitted(true);
  };

  return (
    <main className="legal-page submit-resource-page">
      <div className="submit-resource-container">
        <header className="legal-page-heading submit-resource-heading">
          <span className="section-label">SEO RESOURCE DIRECTORY</span>
          <h1>Submit Your Site</h1>
          <p>
            Submit your website for consideration in our SEO resource directory.
            Please review the listing rules before submitting your website.
          </p>
        </header>

        <section className="submit-guidelines-card" aria-label="Submission guidelines">
          <div className="submit-guideline-section">
            <h2>Listing Rules</h2>
            <ul>
              <li>
                Your directory page must be accessible by a search engine spider.
                This means no forms or JavaScript link pages together, and all
                internal pages must be linked to the home page.
              </li>
              <li>We don't list scraper directories.</li>
              <li>We don't list directories of directories.</li>
              <li>All sites must be in English.</li>
            </ul>
          </div>

          <div className="submit-guideline-section">
            <h2>Our Rights</h2>
            <ul>
              <li>
                We reserve the right to remove your directory from the lists
                without notification or explanation.
              </li>
              <li>
                We reserve the right to change or update your directory
                information without notification.
              </li>
              <li>We reserve the right to change our prices without notification.</li>
              <li>
                We reserve the right to send you email updates regarding our site
                and the services we offer.
              </li>
              <li>
                We reserve the right to change these terms and rules without
                notification.
              </li>
            </ul>
          </div>

          <aside className="submit-sponsor-note">
            <h2>Sponsor your site</h2>
            <p>
              If you want to sponsor your site, please email our team at{" "}
              <a href="mailto:info@seohub.com">
                info@seohub.com
              </a>{" "}
              or WhatsApp{" "}
              <a
                href="https://api.whatsapp.com/message/OI5QWQSQ2J6BG1"
                target="_blank"
                rel="noopener noreferrer"
              >
                +91-9876543210
              </a>.
            </p>
          </aside>
        </section>

        <section className="submit-form-card">
          <header className="submit-form-heading">
            <span className="section-label">GET LISTED</span>
            <h2>Website Submission Form</h2>
            <p>
              This form is for website owners who want to submit their directory
              or website for listing consideration.
            </p>
          </header>

          <form className="submit-resource-form" onSubmit={handleSubmit}>
            <div className="submit-form-grid">
              <fieldset className="submit-form-fieldset submit-form-name-group">
                <legend>Name <span className="required-mark" aria-hidden="true">*</span></legend>
                <div className="submit-form-name-grid">
                <label className="submit-form-field">
                  <span>First Name <span className="required-mark" aria-hidden="true">*</span></span>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={updateField}
                    autoComplete="given-name"
                    required
                  />
                </label>
                <label className="submit-form-field">
                  <span>Last Name <span className="required-mark" aria-hidden="true">*</span></span>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={updateField}
                    autoComplete="family-name"
                    required
                  />
                </label>
                </div>
              </fieldset>

                <label className="submit-form-field">
                  <span>Email <span className="required-mark" aria-hidden="true">*</span></span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label className="submit-form-field">
                  <span>Mobile No. <span className="required-mark" aria-hidden="true">*</span></span>
                  <span className="submit-phone-input">
                    <span aria-hidden="true">+91</span>
                    <input
                      type="tel"
                      name="mobile"
                      value={form.mobile}
                      onChange={updateField}
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder="9876543210"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      title="Enter a 10-digit mobile number."
                      required
                    />
                  </span>
                </label>

                <label className="submit-form-field">
                  <span>WhatsApp No. <span className="required-mark" aria-hidden="true">*</span></span>
                  <span className="submit-phone-input">
                    <span aria-hidden="true">+91</span>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={form.whatsapp}
                      onChange={updateField}
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="9876543210"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      title="Enter a 10-digit WhatsApp number."
                      required
                    />
                  </span>
                </label>

                <label className="submit-form-field submit-form-field-wide">
                  <span>Website / URL <span className="required-mark" aria-hidden="true">*</span></span>
                  <input
                    type="url"
                    name="websiteUrl"
                    value={form.websiteUrl}
                    onChange={updateField}
                    placeholder="https://example.com"
                    pattern="https?://.+"
                    title="Enter a website URL beginning with http:// or https://."
                    required
                  />
                </label>
            </div>

            <fieldset className="submit-form-fieldset">
              <legend>Listing Types <span className="required-mark" aria-hidden="true">*</span></legend>
              <div className="submit-choice-list">
                {listingTypes.map((listingType) => (
                  <label className="submit-choice" key={listingType}>
                    <input
                      type="radio"
                      name="listingType"
                      value={listingType}
                      checked={form.listingType === listingType}
                      onChange={updateField}
                      required
                    />
                    <span>{listingType}</span>
                  </label>
                ))}
              </div>
              <p className="submit-paid-note">
                For Paid Listing Call{" "}
                <a href="tel:+919876543210">+91-9876543210</a>.
              </p>
            </fieldset>

            <fieldset className="submit-form-fieldset">
              <legend>
                Website Categories <span className="required-mark" aria-hidden="true">*</span>
              </legend>
              <div className="submit-category-grid" aria-required="true">
                {websiteCategories.map((category) => (
                  <label className="submit-choice" key={category}>
                    <input
                      type="checkbox"
                      name="categories"
                      value={category}
                      checked={form.categories.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
              {categoryError && (
                <p className="submit-field-error" role="alert">
                  Select at least one website category.
                </p>
              )}
            </fieldset>

            <label className="submit-form-field">
              <span>Message <span className="required-mark" aria-hidden="true">*</span></span>
              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                rows={6}
                placeholder="Tell us more about your website, its content, and why it would be a good fit for our directory."
                required
              />
            </label>

            <div className="submit-form-actions">
              <button className="submit-resource-button" type="submit">
                Submit
              </button>
              {submitted && (
                <p className="submit-success-message" role="status">
                  Thank you! Your website submission has been received.
                  <span>
                    This frontend form has not sent or stored your submission.
                  </span>
                </p>
              )}
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default SubmitResource;
