import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  unavailableEditorPickSites,
  verifiedGermanyClassifiedSites,
} from "../data/germanyClassifiedSites";
import "../bookmarking-sites.css";

function GermanyClassified({ category }) {
  useEffect(() => {
    document.title = `Germany Classified Sites List 2026: ${verifiedGermanyClassifiedSites.length} Verified Platforms | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = `Explore ${verifiedGermanyClassifiedSites.length} verified Germany classified sites, including local marketplaces, vehicle listings, and free or paid ad options.`;
  }, []);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Germany Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">GERMANY CLASSIFIED RESOURCES</span>
          <h1>Germany Classified Sites List 2026: {verifiedGermanyClassifiedSites.length} Verified Platforms</h1>
          <p>Classified websites can help businesses, entrepreneurs, event organizers, and individuals promote their products and services online. Businesses targeting customers in Germany can use relevant classified platforms to publish advertisements, improve online visibility, and reach local audiences.</p>
          <p>German classified websites may offer categories such as events, business services, property, jobs, vehicles, products, and local services. Depending on the platform, users may be able to publish free advertisements or choose paid promotional options.</p>
          <p>Using relevant and reputable classified platforms can help businesses increase brand exposure and generate referral traffic. Listing availability, pricing, approval requirements, and advertising policies vary from one platform to another.</p>
          <p>Choose platforms that genuinely support German locations and are relevant to your business category. Always check the current submission guidelines before publishing an advertisement.</p>
        </header>

        <article className="directory-guide-article" aria-label="Germany classified websites guide">
          <section>
            <h2>About Germany Classified Websites</h2>
            <p>Classified platforms organize advertisements into categories such as products, vehicles, property, jobs, events, and services. Platforms that support German cities and regions can help listings reach local audiences.</p>
            <p>Some platforms allow free listings, while others charge for certain categories or optional promotion. Account requirements and moderation also vary, so check the current rules before submitting an advertisement.</p>
            <p>Use relevant, accurate listings to support local discovery. A classified listing does not guarantee search rankings, backlinks, or business leads.</p>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>One supplied sponsor URL was confirmed as reachable and is shown here with its supplied sponsor distinction. It is not presented as a Germany-specific platform. Twenty-one entries remain pending and one supplied domain was unavailable, so those links are withheld.</p>
            <SiteListingTable id="germany-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p className="site-listing-count">Supplied Editor's Pick URLs pending verification: {pendingEditorPickSites.length}. Unavailable: {unavailableEditorPickSites.length}.</p>
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These seven supplied sponsor listings are separate from the Germany classified platform list. Their appearance here does not imply Germany-specific classified functionality.</p>
            <SiteListingTable id="germany-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Listing Type" getDetail={(site) => site.listingType} />
          </section>

          <section id="germany-classified-list">
            <h2>Here is the Germany Classified Sites List 2026</h2>
            <p>Explore classified websites and marketplaces that support advertisements, local listings, business promotions, and buy-and-sell activities relevant to Germany. Check each platform's country coverage, submission requirements, and listing options before publishing.</p>
            <p>The list includes {verifiedGermanyClassifiedSites.length} unique platforms with a current Germany-relevant classified or marketplace submission flow confirmed. The original “100+” title is not used as a verified count.</p>
            <SiteListingTable
              id="verified-germany-classified-list"
              title="Verified Germany Classified Websites"
              sites={verifiedGermanyClassifiedSites}
              listingHeading="Germany Classified Website"
              detailHeading="Month"
              eyebrow="VERIFIED GERMANY LISTINGS"
              getDetail={(site) => site.month}
              getSearchText={(site) => `${site.websiteName} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.verificationStatus}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel="Search Germany classified platforms by name, category, pricing, or registration"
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

export default GermanyClassified;
