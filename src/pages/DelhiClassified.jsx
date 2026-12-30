import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  pendingEditorPickSites,
  premiumSponsorSites,
  researchedEditorPickSites,
  unavailableEditorPickSites,
  verifiedDelhiClassifiedSites,
  pendingVerificationSites,
} from "../data/delhiClassifiedSites";
import "../bookmarking-sites.css";

function DelhiClassified({ category }) {
  const total = verifiedDelhiClassifiedSites.length;

  useEffect(() => {
    document.title = `Delhi Classified Sites List 2026: ${total} Verified Platforms | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = `Browse ${total} verified Delhi classified websites for local ads, property, vehicles, jobs, products, and services. Check current posting and pricing requirements.`;
  }, [total]);

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Delhi Classified</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">DELHI CLASSIFIED RESOURCES</span>
          <h1>Delhi Classified Sites List 2026: {total} Verified Platforms</h1>
          <p>Delhi classified submission websites allow individuals, businesses, sellers, and service providers to publish advertisements for products, services, properties, jobs, and local offers across Delhi NCR.</p>
          <p>Relevant classified platforms can support local visibility and brand awareness, help promote products and services, and make it easier to reach Delhi-based audiences. A listing may also bring referral visits, depending on the platform and audience.</p>
          <p>Posting options, account requirements, moderation, and fees vary. Review each website’s current rules and choose categories that fit your offer. Listings do not guarantee backlinks, search rankings, traffic, or leads.</p>
        </header>

        <article className="directory-guide-article" aria-label="Delhi classified websites guide">
          <section>
            <h2>What Are Delhi Classified Sites?</h2>
            <p>Classified sites organize advertisements under categories such as products, property, jobs, vehicles, and services. Platforms with Delhi or Delhi NCR location options let advertisers describe an offer and connect with people browsing locally.</p>
            <p>Some sites focus on general buying and selling, while others accept only specialist listings such as homes, cars, or vacancies. Check location coverage, pricing, account rules, and moderation before you submit.</p>
          </section>

          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>This is a separate sponsor section, not a claim that every entry is a Delhi classified platform. Only the supplied sponsor URL with a confirmed active site is displayed as a link; {pendingEditorPickSites.length} remain pending and {unavailableEditorPickSites.length} could not be reached during verification.</p>
            <SiteListingTable id="delhi-editor-picks" title="Editor's Pick Sponsor Listing" sites={editorPickSites} listingHeading="Editor's Pick Sponsor Listing" detailHeading="Month" getDetail={(site) => site.month} />
            <p>To provide a broader, useful editor selection, these nine independently verified Delhi-relevant platforms are listed separately from the supplied sponsor entry. Their inclusion is an editorial recommendation, not a sponsorship claim.</p>
            <SiteListingTable id="delhi-verified-editor-picks" title="Additional Verified Editor's Picks" sites={researchedEditorPickSites} listingHeading="Editor's Pick Website" detailHeading="Month" getDetail={(site) => site.month} />
          </section>

          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>These sponsor entries are kept separate from the Delhi classified recommendations and are not described as Delhi-specific services.</p>
            <SiteListingTable id="delhi-premium-sponsors" title="Premium Sponsor Listing" sites={premiumSponsorSites} listingHeading="Premium Sponsor Listing" detailHeading="Month" getDetail={(site) => site.listingType} />
          </section>

          <section id="delhi-classified-list">
            <h2>Here is the Delhi Classified Sites List 2026</h2>
            <p>The table contains {total} unique platforms with active, Delhi-relevant listing or submission functionality confirmed. The page title’s “35+” is not used as a verified count.</p>
            <SiteListingTable
              id="verified-delhi-classified-list"
              title="Verified Delhi Classified Websites"
              sites={verifiedDelhiClassifiedSites}
              listingHeading="Delhi Classified Website"
              detailHeading="Website Category"
              eyebrow="VERIFIED DELHI LISTINGS"
              getDetail={(site) => site.category}
              getSearchText={(site) => `${site.websiteName} ${site.url} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.approvalType}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel="Search Delhi classified platforms by name, URL, category, pricing, or registration"
              searchable
              paginated
              pageSize={10}
              extraColumns={[
                { key: "submissionType", heading: "Submission Type", render: (site) => site.submissionType },
                { key: "registrationRequired", heading: "Registration Required", render: (site) => site.registrationRequired },
                { key: "approvalType", heading: "Approval Type", render: (site) => site.approvalType },
                { key: "month", heading: "Month", render: (site) => site.month },
                { key: "verificationStatus", heading: "Verification Status", render: (site) => site.verificationStatus },
              ]}
            />
          </section>

          <section>
            <h2>Benefits of Delhi Classified Submission</h2>
            <p>Well-matched local listings can make an offer easier to discover, introduce a business to a relevant Delhi audience, and provide another path to a product, service, or property page. Use accurate locations and contact details so people can assess the offer.</p>
          </section>

          <section>
            <h2>Types of Delhi Classified Websites</h2>
            <p>General classified platforms cover a mix of products and services. Specialist options focus on property and rentals, vehicles, jobs, or local business offers. Some have free basic listings, while others charge for particular categories or enhanced placement.</p>
          </section>

          <section>
            <h2>How to Choose the Right Delhi Classified Site</h2>
            <p>Choose a platform that actively supports Delhi NCR and the category of your offer. Check whether listings are current, how users contact advertisers, what information is required, and whether the service is free or paid. Read its rules before creating an account or submitting details.</p>
          </section>

          <section>
            <h2>How to Submit an Advertisement</h2>
            <ol>
              <li>Select a platform and category that fit the offer.</li>
              <li>Create an account if the site requires one.</li>
              <li>Write a clear, accurate title and description.</li>
              <li>Choose a Delhi or Delhi NCR location and add genuine photos when useful.</li>
              <li>Review fees, contact details, and posting rules before submitting.</li>
              <li>Complete any approval steps and check the published listing.</li>
            </ol>
          </section>

          <section>
            <h2>Free vs Paid Classified Submission</h2>
            <p>Free options can be useful for a basic local ad, but may have category limits or moderation. Paid listings may offer additional placement or listing features. Compare the current terms and expected audience before paying; a paid option does not guarantee enquiries.</p>
          </section>

          <section>
            <h2>Best Practices for Classified Submission</h2>
            <ul>
              <li>Use a truthful title, clear description, and accurate Delhi location.</li>
              <li>Choose the closest matching category and keep contact information current.</li>
              <li>Use genuine images and follow the platform’s content and link policies.</li>
              <li>Update or remove listings when an offer is no longer available.</li>
            </ul>
          </section>

          <section>
            <h2>Common Classified Submission Mistakes</h2>
            <p>Avoid posting the same ad repeatedly, selecting an unrelated category, using misleading claims, leaving out important terms, or paying before checking the platform’s pricing and refund rules. Do not assume that every listing creates a backlink or improves search rankings.</p>
          </section>

          <section>
            <h2>Conclusion</h2>
            <p>Delhi classified websites can help promote local offers when the platform, category, and location match the audience. Review the latest submission rules, provide accurate details, and prioritize useful listings over posting volume.</p>
          </section>

          <section>
            <h2>Frequently Asked Questions</h2>
            <h3>What are Delhi classified submission websites?</h3>
            <p>They are platforms where users can publish local advertisements or listings for categories such as products, property, jobs, vehicles, and services.</p>
            <h3>Are Delhi classified sites free?</h3>
            <p>Some offer free basic listings, while others charge by category or for optional promotion. Check each platform’s current terms.</p>
            <h3>Do classified ads guarantee leads or better rankings?</h3>
            <p>No. Results depend on the listing, platform, audience, and offer. Neither leads nor search ranking changes are guaranteed.</p>
            <h3>Why does the verified list have fewer than 35 websites?</h3>
            <p>Only platforms with a confirmed active, Delhi-relevant listing flow are counted. Pending or irrelevant sites are kept out of the verified table.</p>
          </section>
          <p className="site-listing-count">Original URLs pending verification: {pendingVerificationSites.filter((site) => site.month === "Jan-26").length}. They are not included in the verified table.</p>
        </article>
      </div>
    </main>
  );
}

export default DelhiClassified;
