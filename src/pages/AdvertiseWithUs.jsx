import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  BookOpenText,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CodeXml,
  Handshake,
  Megaphone,
  MonitorPlay,
  MousePointer2,
  PenLine,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
} from "lucide-react";
import "../legal-pages.css";

const advantages = [
  { icon: Target, title: "Relevant audience", text: "Introduce your offer to readers exploring SEO, digital marketing, website growth and online business resources." },
  { icon: Megaphone, title: "Brand visibility", text: "Give visitors a clear way to discover your company, product or service in a digital marketing context." },
  { icon: SearchCheck, title: "Targeted exposure", text: "Discuss placements that align your message with pages and topics relevant to what you provide." },
  { icon: Sparkles, title: "Brand awareness", text: "Build familiarity by presenting useful information about your work to people interested in digital growth." },
  { icon: Handshake, title: "Partnership opportunities", text: "Explore thoughtful campaigns and collaborations that support SEOHub readers and fit our subject matter." },
  { icon: BadgeCheck, title: "Relevant promotion", text: "Promote solutions that can be clearly explained and are genuinely useful to an SEO and marketing audience." },
];

const opportunities = [
  { icon: BookOpenText, title: "Sponsored articles", text: "A sponsored article can explain a company, product or service in a useful editorial format. Proposals should be original, accurate and clearly identified as sponsored where appropriate." },
  { icon: MonitorPlay, title: "Banner advertising", text: "Possible display format examples include 970 × 250 and 728 × 90. Ask us to confirm current specifications, suitable pages and availability for your enquiry." },
  { icon: SearchCheck, title: "Sponsored listings", text: "Relevant businesses, platforms or services may be considered for a clearly labeled feature in an appropriate resource section." },
  { icon: CodeXml, title: "Product and service promotion", text: "SEO tools, software, digital marketing services and related business solutions may be suitable for focused promotion when the information is useful to readers." },
  { icon: Handshake, title: "Brand partnerships", text: "Share an idea for a campaign or promotional partnership. We can discuss goals, fit and possible arrangements after reviewing the proposal." },
  { icon: PenLine, title: "Content collaboration", text: "Work with SEOHub on educational content that offers practical information while transparently communicating any commercial relationship." },
];

const suitableBusinesses = [
  "SEO agencies", "Digital marketing agencies", "SEO software providers", "Website development companies",
  "Hosting providers", "SaaS businesses", "Content marketing platforms", "Online business tools",
  "Marketing consultants", "Relevant educational platforms",
];

const principles = [
  { icon: Target, title: "Relevance", text: "Promotional proposals should connect to SEO, digital marketing, online business or a related topic." },
  { icon: BadgeCheck, title: "Transparency", text: "Sponsored placements should be identified clearly so readers understand the nature of the content." },
  { icon: BookOpenText, title: "Content quality", text: "Sponsored material should be useful, accurate, original and professionally presented." },
  { icon: UsersRound, title: "User experience", text: "Advertising should be presented thoughtfully and should not unnecessarily interrupt visitors." },
  { icon: ShieldCheck, title: "Editorial standards", text: "Commercial content should not compromise the accuracy or independence of informational material." },
];

const processSteps = [
  { number: "01", title: "Send an enquiry", text: "Tell us about your company, product or service and what you hope to achieve through advertising." },
  { number: "02", title: "Share your requirements", text: "Include the format you have in mind, audience, preferred placement and any campaign details." },
  { number: "03", title: "Review and discussion", text: "We can review the proposal and discuss suitability, availability and possible arrangements." },
  { number: "04", title: "Confirmation and publication", text: "If a proposal is accepted, we will confirm the agreed details and coordinate the campaign or publication." },
];

const guidelines = [
  "Advertising should be relevant to SEO, digital marketing, online business or related subjects.",
  "Submitted claims and supporting information must be accurate and original.",
  "Misleading claims, spam, malware, scams and deceptive promotions are not accepted.",
  "Illegal or prohibited products and services are not accepted.",
  "Sponsored content should be identified appropriately.",
  "Proposals are subject to review and placement availability; SEOHub may decline unsuitable requests.",
];

const faqs = [
  ["What is SEOHub advertising?", "SEOHub advertising refers to potential promotional placements or partnerships on the website, such as sponsored content, display advertising or relevant resource features. Every proposal is considered individually."],
  ["Who can advertise on SEOHub?", "Businesses and organizations related to SEO, digital marketing, website development, hosting, SaaS, online business tools and relevant education may enquire. Proposals should fit the website's topics and reader needs."],
  ["What advertising options are available?", "You can ask about sponsored articles, banner advertising, sponsored listings, product or service promotion, brand partnerships and content collaboration. Specific placements depend on review and availability."],
  ["Can I submit a sponsored article?", "Yes, you can enquire about a sponsored article. Share the proposed topic, company details and any commercial relationship. Submission does not guarantee acceptance or publication."],
  ["Can I promote my SEO tool or software?", "You can send an enquiry about an SEO tool, software product or related service. We review whether the offer and proposed format are relevant and suitable."],
  ["How can I enquire about advertising prices?", "Use the Contact page and select or describe your advertising enquiry. Share the format and campaign details so the team can discuss possible arrangements. No standard pricing is published here."],
  ["Is every advertising proposal accepted?", "No. Proposals are reviewed for relevance, accuracy, quality, availability and fit with SEOHub's guidelines. A request may be declined."],
  ["How long does the advertising review process take?", "Review timing can vary with the proposal and current availability. Contact SEOHub for an update; no fixed response or publication time is promised on this page."],
  ["Can I request a specific advertising placement?", "Yes. Include your preferred page, format or placement in the enquiry. Requests are subject to suitability and availability and are not guaranteed."],
  ["How do I contact SEOHub for advertising enquiries?", "Visit the existing Contact page and send a message describing your business, proposed format and campaign goals."],
];

function AdvertiseWithUs() {
  useEffect(() => {
    document.title = "Advertise With SEOHub | SEO and Digital Marketing Partnerships";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "Explore SEO advertising, sponsored articles and relevant partnership opportunities with SEOHub. Enquire about formats, suitability and availability.";
  }, []);

  return (
    <main className="legal-page advertise-page-shell">
      <div className="legal-container advertise-page">
        <nav className="advertise-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Advertise With Us</span>
        </nav>

        <header className="advertise-hero">
          <div className="advertise-hero-copy">
            <span className="advertise-eyebrow">PARTNER WITH SEOHUB</span>
            <h1>Advertise With SEOHub</h1>
            <p>SEOHub brings together resources for people interested in SEO, digital marketing, website growth, online business and digital tools. Advertising gives relevant brands an opportunity to introduce their products, services and solutions in a context connected to those interests.</p>
            <p>Tell us what you have in mind. We can discuss possible formats, suitability and availability without promising a particular placement or campaign result.</p>
            <div className="advertise-hero-actions">
              <a className="advertise-button primary" href="#advertising-opportunities"><MousePointer2 size={17} />Explore Advertising Opportunities</a>
              <Link className="advertise-button secondary" to="/contact">Contact Our Team</Link>
            </div>
          </div>
          <div className="advertise-hero-panel" role="region" aria-labelledby="advertise-panel-title">
            <span className="advertise-panel-icon"><ChartNoAxesCombined size={24} /></span>
            <h2 id="advertise-panel-title">Promotion with a clear fit</h2>
            <p>We welcome enquiries that connect useful products and services with the topics SEOHub covers.</p>
            <ul><li>Relevant to our subject matter</li><li>Transparent about sponsorship</li><li>Reviewed for suitability</li></ul>
          </div>
        </header>

        <section className="advertise-content-section" aria-labelledby="advertise-why-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">WHY SEOHUB</span>
            <h2 id="advertise-why-title">Why Advertise With SEOHub?</h2>
            <p>Advertising works best when the offer and the content around it make sense for the people reading. SEOHub provides a subject-focused setting for introducing relevant solutions.</p>
          </div>
          <div className="advertise-card-grid advantages-grid">
            {advantages.map(({ icon: Icon, title, text }) => <article className="advertise-info-card" key={title}><span className="advertise-card-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="advertise-content-section" id="advertising-opportunities" aria-labelledby="advertise-opportunities-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">WAYS TO WORK TOGETHER</span>
            <h2 id="advertise-opportunities-title">Advertising Opportunities</h2>
            <p>These are formats you can enquire about. Particular placements, inventory and campaign arrangements are discussed individually and depend on review and availability.</p>
          </div>
          <div className="advertise-card-grid opportunities-grid">
            {opportunities.map(({ icon: Icon, title, text }) => <article className="advertise-info-card opportunity-card" key={title}><span className="advertise-card-icon"><Icon size={21} /></span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section className="advertise-content-section advertise-suitable-section" aria-labelledby="advertise-suitable-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">A GOOD SUBJECT FIT</span>
            <h2 id="advertise-suitable-title">Who Can Advertise?</h2>
            <p>We welcome enquiries from organizations whose products, services or expertise relate to SEOHub's topics and can be presented accurately to readers.</p>
          </div>
          <ul className="advertise-suitable-list">{suitableBusinesses.map((business) => <li key={business}><BadgeCheck size={17} aria-hidden="true" />{business}</li>)}</ul>
          <p className="advertise-wide-note">This list is illustrative. Relevance to SEOHub's audience and website subject matter is considered for every proposal.</p>
        </section>

        <section className="advertise-content-section" aria-labelledby="advertise-approach-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">OUR APPROACH</span>
            <h2 id="advertise-approach-title">Advertising With Care</h2>
            <p>Commercial partnerships should be clear to readers and should support a trustworthy, useful website experience.</p>
          </div>
          <div className="advertise-card-grid principles-grid">
            {principles.map(({ icon: Icon, title, text }) => <article className="advertise-principle-card" key={title}><Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>)}
          </div>
        </section>

        <section className="advertise-content-section advertise-process-section" aria-labelledby="advertise-process-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">GETTING STARTED</span>
            <h2 id="advertise-process-title">How to Advertise With Us</h2>
            <p>Every enquiry is reviewed. The steps below describe how a proposal may move forward if it is suitable and a placement is available.</p>
          </div>
          <ol className="advertise-process-grid">{processSteps.map((step) => <li className="advertise-step-card" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
        </section>

        <section className="advertise-content-section advertise-guidelines-section" aria-labelledby="advertise-guidelines-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">BEFORE YOU ENQUIRE</span>
            <h2 id="advertise-guidelines-title">Advertising Guidelines</h2>
            <p>These guidelines help keep promotions relevant, credible and appropriate for SEOHub readers.</p>
          </div>
          <ul className="advertise-guidelines-list">{guidelines.map((guideline) => <li key={guideline}><ShieldCheck size={18} aria-hidden="true" /><span>{guideline}</span></li>)}</ul>
        </section>

        <section className="advertise-relevance-callout" aria-labelledby="advertise-relevance-title">
          <span className="advertise-callout-icon"><UsersRound size={22} /></span>
          <div><span className="advertise-eyebrow">A BETTER FIT FOR READERS</span><h2 id="advertise-relevance-title">Why Relevance Matters</h2><p>Readers come to SEOHub for information about SEO, website growth and digital marketing. Promotions connected to those subjects are more useful in that setting than unrelated offers. A close topic fit also helps us present the product or service with the context readers need to evaluate it.</p></div>
        </section>

        <section className="advertise-content-section advertise-faq-section" aria-labelledby="advertise-faq-title">
          <div className="advertise-section-heading">
            <span className="advertise-eyebrow">COMMON QUESTIONS</span>
            <h2 id="advertise-faq-title">Frequently Asked Questions</h2>
          </div>
          <div className="advertise-faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>

        <section className="advertise-final-cta" aria-labelledby="advertise-final-title">
          <span className="advertise-callout-icon"><BriefcaseBusiness size={22} /></span>
          <div><span className="advertise-eyebrow">START A CONVERSATION</span><h2 id="advertise-final-title">Let's Discuss Your Advertising Goals</h2><p>If your business has a relevant product, service or partnership idea, contact SEOHub with the details. We can review your proposal and discuss possible next steps.</p></div>
          <Link className="advertise-button primary" to="/contact">Contact Us About Advertising</Link>
        </section>
      </div>
    </main>
  );
}

export default AdvertiseWithUs;
