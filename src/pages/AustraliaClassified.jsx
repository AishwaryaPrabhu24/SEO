import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  verifiedAustraliaClassifiedSites,
} from "../data/australiaClassifiedSites";
import "../bookmarking-sites.css";

function AustraliaClassified({ category }) {
  useEffect(() => {
    document.title = "Australia Classified Sites List 2026: 18 Verified Platforms | SEOHub";
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = "Explore 18 verified Australian classified, marketplace, service, and business listing platforms. Check listing type, pricing, and submission requirements.";
  }, []);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Australia Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">AUSTRALIA CLASSIFIED RESOURCES</span>
          <h1>Top 18 Verified Australia Classified Sites List 2026</h1>
          <p>Want to advertise your products or services in Australia? Classified websites can help businesses, individuals, and service providers promote their offerings through online listing platforms.</p>
          <p>This guide provides an Australia Classified Sites List featuring websites where users may be able to publish advertisements, product listings, services, and business information.</p>
          <p>Australian classified websites can help increase online visibility, generate potential referral traffic, and connect businesses with relevant local audiences.</p>
          <p>Classified platforms offer different categories, registration requirements, moderation policies, and free or paid listing options. Always check the platform's current submission guidelines before posting an advertisement.</p>
        </header>

        <article className="directory-guide-article" aria-label="Australia classified listings guide">
          <section>
            <h2>What Are Classified Submission Websites?</h2>
            <p>Classified submission websites let individuals and businesses publish offers in categories such as products, services, jobs, vehicles, property, and local business listings. Some are broad marketplaces; others focus on one industry or region.</p>
            <p>A useful listing can describe an offer clearly and help it reach Australian audiences searching by location or category. Platforms differ in whether listings are free or paid, whether an account is needed, and whether a moderator reviews a submission before publication.</p>
            <p>Use a platform that fits the offer and audience. Keep details accurate, follow the site's rules, and avoid duplicate or misleading ads. A listing can provide a discovery opportunity, but it does not guarantee traffic or search rankings.</p>
          </section>
          <section>
            <h2>How to Choose an Australia Classified Site</h2>
            <ul>
              <li>Check that the site supports Australian locations and the category you need.</li>
              <li>Review current free and paid listing options before submitting.</li>
              <li>Confirm whether account registration, identity checks, or manual approval apply.</li>
              <li>Use genuine, complete information and follow the platform's posting rules.</li>
            </ul>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>This table now has 10 working links: one reachable entry from the supplied picks and nine additional marketplaces independently checked from outside that list. Some additional picks serve other countries; they are shown as separate editor picks and are not presented as Australian classified sites. One supplied URL is inactive and 21 supplied URLs remain pending verification. “Editor's Pick” is the supplied label, not an independently confirmed award.</p>
            <SiteListingTable id="australia-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p className="site-listing-count">21 supplied Editor's Pick URLs remain pending verification; one was excluded as inactive. Pending URLs are not shown as working links.</p>
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These seven supplied URLs loaded during checking. They are presented only as sponsor entries and are not classified as Australian classified platforms.</p>
            <SiteListingTable id="australia-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Listing Type" getDetail={(site) => site.listingType} />
          </section>

          <section id="australia-classified-list">
            <h2>Here is the Australia Classified Sites List 2026</h2>
            <p>The table contains {verifiedAustraliaClassifiedSites.length} verified platforms. Some are general classifieds; others are Australian business directories or specialist marketplaces. Pricing and account requirements are listed only where confirmed from current site information.</p>
            <SiteListingTable
              id="verified-australia-classified-list"
              title="Verified Australia Classified Sites List 2026"
              sites={verifiedAustraliaClassifiedSites}
              listingHeading="Australia Classified List"
              detailHeading="Month"
              eyebrow="VERIFIED AUSTRALIA LISTINGS"
              getDetail={(site) => site.month}
              searchable
              paginated
              pageSize={25}
              paginationLabel="Verified Australian classified platform pages"
              extraColumns={[
                { key: "type", heading: "Listing Type", render: (site) => site.listingType },
                { key: "pricing", heading: "Free / Paid", render: (site) => site.pricingType },
                { key: "registration", heading: "Registration", render: (site) => site.registrationRequired },
              ]}
            />
          </section>
        </article>
      </div>
    </main>
  );
}

export default AustraliaClassified;
