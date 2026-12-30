import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import "../bookmarking-sites.css";

function ClassifiedLocationPage({ category, page }) {
  const count = page.verifiedClassifiedSites.length;
  const locationTitle = page.name.replace(/ Classified$/, "");
  useEffect(() => {
    document.title = `${page.title || `Top ${count} Verified ${locationTitle} Classified Sites List 2026`} | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = page.metaDescription || `Explore ${count} verified classified and marketplace platforms supporting ${page.location}, with local submission, pricing, registration, and review details.`;
  }, [count, locationTitle, page.location, page.title, page.metaDescription]);

  const locationName = page.location;
  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>Classified</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{page.name}</span>
        </nav>
        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">{page.name.toUpperCase()} RESOURCES</span>
          <h1>{page.title || `Top ${count} Verified ${locationTitle} Classified Sites List 2026`}</h1>
          <p>{page.introduction}</p>
          <p>Relevant classified websites may support local visibility, product and business promotion, customer discovery, and referral visits. Actual results depend on each platform, audience, listing quality, and current policies.</p>
          <p>Check location coverage, category rules, current pricing, registration requirements, and moderation before submitting. A listing does not guarantee rankings, backlinks, traffic, or leads.</p>
        </header>
        <article className="directory-guide-article" aria-label={`${page.name} classified websites guide`}>
          <section>
            <h2>What Are {locationName} Classified Sites?</h2>
            <p>These platforms organize locally relevant advertisements and listings into categories such as products, property, jobs, vehicles, services, and business offers. Some are broad marketplaces; others accept listings for a specific category.</p>
            <p>Confirm that the platform accepts the location and type of listing you need. Posting fees, account requirements, and review processes vary.</p>
          </section>
          <section>
            <h2>Here is the Editor's Pick List 2026</h2>
            <p>No shared editor-pick links are displayed here because they did not pass current location-specific submission verification.</p>
          </section>
          <section>
            <h2>Here is the Premium Sponsor List 2026</h2>
            <p>No shared premium-sponsor links are displayed here because their classified submission support for {locationName} could not be verified.</p>
          </section>
          <section>
            <h2>Here is the {locationTitle} Classified Sites List 2026</h2>
            <p>This table contains {count} unique platforms with a listing or submission flow and location support confirmed for {locationName}. The supplied target title count is not used where verification did not support it.</p>
            <SiteListingTable
              id={`${page.slug}-verified-list`}
              title={`Verified ${locationTitle} Classified Websites`}
              sites={page.verifiedClassifiedSites}
              listingHeading="Classified Website"
              detailHeading={page.detailHeading || "Website Category"}
              eyebrow={`VERIFIED ${locationTitle.toUpperCase()} LISTINGS`}
              getDetail={page.getDetail || ((site) => site.category)}
              getSearchText={(site) => `${site.websiteName} ${site.url} ${page.location} ${site.category} ${site.submissionType} ${site.registrationRequired} ${site.approvalType}`}
              searchPlaceholder="Search websites, categories, pricing, or registration"
              searchLabel={`Search ${page.name} classified websites by name, category, pricing, or registration`}
              searchOnChange={page.searchOnChange ?? true}
              searchable
              paginated
              showSinglePagePagination={page.showSinglePagePagination}
              pageSize={page.pageSize || 25}
              extraColumns={page.extraColumns || [
                { key: "submissionType", heading: "Submission Type", render: (site) => site.submissionType },
                { key: "registration", heading: "Registration Required", render: (site) => site.registrationRequired },
                { key: "approval", heading: "Approval Type", render: (site) => site.approvalType },
                { key: "month", heading: "Month", render: (site) => site.month },
                { key: "verification", heading: "Verification Status", render: (site) => site.verificationStatus },
              ]}
            />
          </section>
          {page.articleSections?.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <section>
            <h2>Benefits of Classified Submission in {locationName}</h2>
            <p>A well-matched local listing can make an offer easier to discover, help customers compare options, and create another route to contact a seller, employer, or service provider. Relevance and accurate location details matter more than submission volume.</p>
          </section>
          <section>
            <h2>Types of Classified Websites</h2>
            <p>Common types include general marketplaces, buy-and-sell platforms, property and rental portals, job boards, vehicle listings, and business or service marketplaces. Some offer free basic listings and charge for selected categories or promotion.</p>
          </section>
          <section>
            <h2>How to Choose the Right Classified Site</h2>
            <p>Choose a platform with current listings and explicit support for {locationName} and your category. Review how users contact advertisers, what information is required, whether a fee applies, and how submissions are reviewed.</p>
          </section>
          <section>
            <h2>How to Submit an Advertisement</h2>
            <ol><li>Select a suitable platform and category.</li><li>Create an account if required.</li><li>Write a clear and accurate listing.</li><li>Choose the relevant location and add genuine photos when useful.</li><li>Review fees and posting rules before submitting.</li><li>Complete any approval step and check the live listing.</li></ol>
          </section>
          <section>
            <h2>Free vs Paid Classified Submission</h2>
            <p>Free listings may have limits, category restrictions, or moderation. Paid options may add placement or listing features. Compare the current terms before paying; neither free nor paid placement guarantees enquiries.</p>
          </section>
          <section>
            <h2>Best Practices for Classified Submission</h2>
            <ul><li>Use an accurate title, description, category, and location.</li><li>Keep contact information and availability current.</li><li>Use genuine photos and follow platform policies.</li><li>Update or remove a listing when the offer changes.</li></ul>
          </section>
          <section>
            <h2>Common Classified Submission Mistakes</h2>
            <p>Avoid duplicate posts, misleading descriptions, irrelevant categories, inaccurate locations, and paying before reviewing the platform’s terms. Do not assume an ad creates a backlink or improves search rankings.</p>
          </section>
          <section>
            <h2>Conclusion</h2>
            <p>Classified platforms can help connect relevant offers with local audiences when the location, category, and listing details fit. Check each platform’s current rules and focus on useful, accurate posts.</p>
          </section>
          <section>
            <h2>Frequently Asked Questions</h2>
            <h3>Are all classified websites free?</h3><p>No. Some have free basic listings, some charge, and others use a mixture of free and paid options.</p>
            <h3>Do classified listings guarantee leads or better rankings?</h3><p>No. Outcomes vary by platform and listing; neither leads nor ranking changes are guaranteed.</p>
            <h3>Why does the verified count differ from the supplied title target?</h3><p>Only websites with confirmed location support and an active listing or submission flow are counted. Pending and irrelevant entries are kept separate.</p>
          </section>
        </article>
      </div>
    </main>
  );
}

export default ClassifiedLocationPage;
