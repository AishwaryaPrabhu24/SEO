import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  verifiedCanadaClassifiedSites,
} from "../data/canadaClassifiedSites";
import "../bookmarking-sites.css";

function CanadaClassified({ category }) {
  useEffect(() => {
    document.title = `Canada Classified Sites List 2026: ${verifiedCanadaClassifiedSites.length} Verified Platforms | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = `Browse ${verifiedCanadaClassifiedSites.length} checked Canadian classified and marketplace platforms. Compare listing categories, pricing, account requirements, and current submission notes.`;
  }, []);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Canada Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">CANADA CLASSIFIED RESOURCES</span>
          <h1>Canada Classified Sites List 2026: {verifiedCanadaClassifiedSites.length} Verified Platforms</h1>
          <p>Classified websites are useful for businesses, website owners, entrepreneurs, and individuals who want to promote their products or services online. These platforms allow users to publish advertisements under relevant categories and connect with potential customers.</p>
          <p>Canadian classified websites can help businesses reach local audiences, promote products and services, and generate referral traffic. Some platforms offer free advertisements, while others may have paid listing options or additional requirements.</p>
          <p>Users should check each platform's current listing rules, supported locations, pricing, and approval process before submitting an advertisement.</p>
        </header>

        <article className="directory-guide-article" aria-label="Canada classified websites guide">
          <section>
            <h2>How Canadian Classified Websites Work</h2>
            <p>Classified websites let people and businesses publish advertisements under categories such as items for sale, vehicles, property, jobs, services, and local business offers. A listing can help promote a product or service to people browsing in a Canadian city or region.</p>
            <p>Platforms differ in their locations, categories, fees, registration requirements, and moderation. Some provide free basic ads, while others charge for particular categories or optional promotion. Review the current submission instructions before posting.</p>
            <p>Relevant, genuine listings give readers accurate information and fit the platform's audience. Avoid duplicate or misleading ads, and do not expect a listing to guarantee search rankings, backlinks, or traffic.</p>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>One supplied sponsor entry was confirmed as a live classified site. It is shown here only as an Editor's Pick sponsor entry; it is not represented as a Canadian platform. Twenty-one supplied entries remain unconfirmed and one supplied domain was unavailable, so those URLs are withheld from the working-link table.</p>
            <SiteListingTable id="canada-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p className="site-listing-count">Pending supplied Editor's Pick URLs: {pendingEditorPickSites.length}. They are not displayed as verified working links.</p>
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These supplied sponsor URLs loaded during checks. This sponsor section is separate from the Canada Classified platform list and does not imply Canadian classified functionality.</p>
            <SiteListingTable id="canada-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Listing Type" getDetail={(site) => site.listingType} />
          </section>

          <section id="canada-classified-list">
            <h2>Here is the Canada Classified Sites List 2026</h2>
            <p>Explore classified websites that support Canadian listings, advertisements, marketplaces, and local business promotions. Check each platform's eligibility and submission guidelines before publishing.</p>
            <p>The table contains {verifiedCanadaClassifiedSites.length} platforms with a current Canadian listing or posting flow confirmed. It includes free, paid, and mixed-price services, so it does not describe every entry as free.</p>
            <SiteListingTable
              id="verified-canada-classified-list"
              title="Verified Canada Classified Websites"
              sites={verifiedCanadaClassifiedSites}
              listingHeading="Canada Classified Website"
              detailHeading="Month"
              eyebrow="VERIFIED CANADIAN LISTINGS"
              getDetail={(site) => site.month}
              getSearchText={(site) => `${site.websiteName} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.verificationStatus}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel="Search Canadian classified platforms by name, category, pricing, or registration"
              searchable
              paginated
              pageSize={25}
              showSinglePagePagination
              paginationLabel="Verified Canadian classified platform pages"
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

export default CanadaClassified;
