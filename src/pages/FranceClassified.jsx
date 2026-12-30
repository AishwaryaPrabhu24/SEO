import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  verifiedFranceClassifiedSites,
} from "../data/franceClassifiedSites";
import "../bookmarking-sites.css";

function FranceClassified({ category }) {
  useEffect(() => {
    document.title = `France Classified Sites List 2026: ${verifiedFranceClassifiedSites.length} Verified Platforms | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = `Compare ${verifiedFranceClassifiedSites.length} verified classified platforms supporting France, including free and paid ad options, local marketplaces, and listing requirements.`;
  }, []);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">France Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">FRANCE CLASSIFIED RESOURCES</span>
          <h1>France Classified Sites List 2026: {verifiedFranceClassifiedSites.length} Verified Platforms</h1>
          <p>Classified websites can help businesses, entrepreneurs, event organizers, and individuals promote their products and services online. Businesses targeting customers in France can use relevant classified platforms to publish advertisements, improve online visibility, and reach local audiences.</p>
          <p>France classified websites may offer categories such as events, business services, property, jobs, vehicles, products, and local services. Depending on the platform, users may be able to publish free advertisements or choose paid promotional options.</p>
          <p>Using relevant and reputable classified platforms can help businesses increase brand exposure and generate referral traffic. Listing availability, pricing, approval requirements, and advertising policies vary from one platform to another.</p>
          <p>Always check the platform's current submission guidelines before publishing an advertisement.</p>
        </header>

        <article className="directory-guide-article" aria-label="France classified websites guide">
          <section>
            <h2>About France Classified Websites</h2>
            <p>Classified platforms organize local advertisements into categories such as products, vehicles, property, jobs, events, and services. A platform with France coverage can help a listing reach people browsing by French city, region, or category.</p>
            <p>Sites differ in what they accept, whether posting is free or paid, whether an account is needed, and how listings are reviewed. Check each site's current conditions and use accurate details that fit its audience.</p>
            <p>A classified listing can provide another way for people to discover an offer, but it does not guarantee rankings, backlinks, or business leads.</p>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>One supplied sponsor entry was confirmed as a working classified website and is displayed with its supplied label. It is not described as a France-specific site. Twenty-one supplied entries remain pending and one supplied domain was unavailable, so they are not presented as verified working links.</p>
            <SiteListingTable id="france-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p className="site-listing-count">Pending supplied Editor's Pick URLs: {pendingEditorPickSites.length}. They are withheld from this working-link table.</p>
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These seven supplied sponsor entries are separate from the France classified platform list. Their appearance here does not imply France-specific classified functionality.</p>
            <SiteListingTable id="france-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Listing Type" getDetail={(site) => site.listingType} />
          </section>

          <section id="france-classified-list">
            <h2>Here is the France Classified Sites List 2026</h2>
            <p>Explore classified websites that support advertisements, marketplaces, business promotions, and local listings relevant to France. Check each platform's country coverage, submission requirements, and listing options before publishing.</p>
            <p>The table contains {verifiedFranceClassifiedSites.length} platforms with France coverage and a current classified submission or distribution flow confirmed. Pricing varies by platform and listing type.</p>
            <SiteListingTable
              id="verified-france-classified-list"
              title="Verified France Classified Websites"
              sites={verifiedFranceClassifiedSites}
              listingHeading="France Classified Website"
              detailHeading="Month"
              eyebrow="VERIFIED FRANCE LISTINGS"
              getDetail={(site) => site.month}
              getSearchText={(site) => `${site.websiteName} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.verificationStatus}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel="Search France classified platforms by name, category, pricing, or registration"
              searchable
              paginated
              pageSize={25}
              showSinglePagePagination
              paginationLabel="Verified France classified platform pages"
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

export default FranceClassified;
