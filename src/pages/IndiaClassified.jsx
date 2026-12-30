import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  unavailableEditorPickSites,
  verifiedIndiaClassifiedSites,
} from "../data/indiaClassifiedSites";
import "../bookmarking-sites.css";

function IndiaClassified({ category }) {
  useEffect(() => {
    document.title = `India Classified Sites List 2026: ${verifiedIndiaClassifiedSites.length} Verified Platforms | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = `Explore ${verifiedIndiaClassifiedSites.length} verified India classified platforms, including local marketplaces, property and vehicle listings, and free or paid ad options.`;
  }, []);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">India Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">INDIA CLASSIFIED RESOURCES</span>
          <h1>India Classified Sites List 2026: {verifiedIndiaClassifiedSites.length} Verified Platforms</h1>
          <p>Want to promote your products or services in India? Classified websites can help businesses, entrepreneurs, and individuals reach potential customers by publishing advertisements under relevant categories.</p>
          <p>Indian classified platforms cover a wide range of categories, including products, vehicles, property, jobs, business services, events, and local services. Depending on the platform, users may be able to publish free advertisements or choose paid promotional options.</p>
          <p>Relevant classified websites can help improve brand visibility, generate referral traffic, and connect businesses with local audiences. The value of each platform depends on its relevance, audience, listing quality, and current submission policies.</p>
          <p>Choose platforms that are relevant to your business and target location. Always check their current listing rules, pricing, and approval requirements before submitting an advertisement.</p>
        </header>

        <article className="directory-guide-article" aria-label="India classified websites guide">
          <section>
            <h2>About India Classified Websites</h2>
            <p>Indian classified websites organize ads and local listings across product, vehicle, property, job, service, and business categories. Some platforms focus on one city or market, while others allow users to choose from locations across India.</p>
            <p>Posting terms vary. Some sites provide free listings and charge for optional promotion or lead services; specialist portals may have their own eligibility and pricing rules. Registration and moderation requirements also differ.</p>
            <p>Use platforms that fit your offer and target location. A listing can support discovery, but it does not guarantee rankings, backlinks, or business leads.</p>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            
            <SiteListingTable id="india-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p className="site-listing-count">Supplied Editor's Pick URLs pending verification: {pendingEditorPickSites.length}. Unavailable: {unavailableEditorPickSites.length}.</p>
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These seven supplied sponsor listings are separate from the India classified platform list. Their appearance here does not imply India-specific classified functionality.</p>
            <SiteListingTable id="india-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Listing Type" getDetail={(site) => site.listingType} />
          </section>

          <section id="india-classified-list">
            <h2>Here is the India Classified Sites List 2026</h2>
            <p>Explore classified websites and marketplaces that support Indian advertisements, local listings, business promotions, and buy-and-sell activities. These platforms may help users promote products, services, property, jobs, and other offerings across different Indian cities.</p>
            <p>The list contains {verifiedIndiaClassifiedSites.length} unique platforms with an India-relevant listing or ad submission flow confirmed. The supplied “200+” title is not used as a verified count.</p>
            <SiteListingTable
              id="verified-india-classified-list"
              title="Verified India Classified Websites"
              sites={verifiedIndiaClassifiedSites}
              listingHeading="India Classified Website"
              detailHeading="Month"
              eyebrow="VERIFIED INDIA LISTINGS"
              getDetail={(site) => site.month}
              getSearchText={(site) => `${site.websiteName} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.verificationStatus}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel="Search India classified platforms by name, category, pricing, or registration"
              searchable
              paginated
              pageSize={25}
              extraColumns={[
                { key: "category", heading: "Website Category", render: (site) => site.category },
                { key: "pricing", heading: "Submission Type", render: (site) => site.submissionType },
                { key: "registration", heading: "Registration", render: (site) => site.registrationRequired },
                { key: "status", heading: "Status", render: (site) => site.verificationStatus },
              ]}
            />
          </section>
        </article>
      </div>
    </main>
  );
}

export default IndiaClassified;
