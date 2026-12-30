import { useEffect } from "react";
import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import "../bookmarking-sites.css";

function MoreSeoSubmissionPage({ category, subcategory, page }) {
  const count = page.sites.length;
  const sectionId = (heading) => `${page.id}-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
  const mainTableId = `${page.id}-submission-sites`;

  useEffect(() => {
    document.title = `${page.metaTitle || page.title} | SEOHub`;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = page.metaDescription;
  }, [page]);

  const sponsorTable = (sites, id, title, secondColumn) => (
    <SiteListingTable
      id={id}
      title={title}
      sites={sites}
      listingHeading="Sponsor Listing"
      detailHeading={secondColumn}
      getDetail={(site) => secondColumn === "Month" ? site.month : site.listingType}
      searchable={false}
      paginated={false}
    />
  );

  return (
    <main className="khazana-detail-page bookmarking-sites-page directory-guide-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link><span aria-hidden="true">/</span>
          <Link to={`/resources/${category.slug}`}>{category.name}</Link><span aria-hidden="true">/</span>
          <span aria-current="page">{subcategory}</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">{category.name.toUpperCase()} RESOURCES</span>
          <h1>{page.title} ({page.countSummary || `${count} verified platforms`})</h1>
          <p>{page.introduction}</p>
          <p>Features, fees, account checks, visibility, and moderation can change. Review each service's current terms before submitting.</p>
          <p>Submission does not guarantee indexing, rankings, traffic, or backlinks. Link attributes and external-link permissions vary by service.</p>
        </header>

        <article className="directory-guide-article" aria-label={`${subcategory} guide`}>
          {page.sponsorDisclosure && <p>{page.sponsorDisclosure}</p>}
          {page.editorPickSites?.length
            ? sponsorTable(page.editorPickSites, `${page.id}-editor-picks`, page.editorPickTitle || "Editor's Pick Sponsor List", "Month")
            : <section><h2>{page.editorPickTitle || "Editor's Pick Sponsor List"}</h2><p>No category-specific sponsor submission facility was confirmed for this list.</p></section>}
          {page.premiumSponsorSites?.length
            ? sponsorTable(page.premiumSponsorSites, `${page.id}-premium-sponsors`, page.premiumSponsorTitle || "Premium Sponsor List", "Listing Type")
            : <section><h2>{page.premiumSponsorTitle || "Premium Sponsor List"}</h2><p>No category-specific sponsor submission facility was confirmed for this list. Sponsorship is separate from verified submission platforms.</p></section>}
          {page.sections.map((section) => (
            <section key={section.heading} id={sectionId(section.heading)}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </article>

        <SiteListingTable
          id={mainTableId}
          title={page.tableTitle || `${page.listHeading} (${count} verified)`}
          sites={page.sites}
          listingHeading={page.table?.listingHeading || (page.showMonth ? "Visit Website" : "Website URL")}
          detailHeading={page.table?.detailHeading || "Submission Type / Platform"}
          eyebrow="VERIFIED SUBMISSION PLATFORMS"
          getDetail={page.getDetail || ((site) => site.platformType)}
          getListingLabel={page.getListingLabel}
          getSearchText={(site) => Object.values(site).join(" ")}
          searchPlaceholder="Search website, platform, access, or publishing details"
          searchLabel={`Search ${subcategory} platforms by website and details`}
          searchable
          searchOnChange
          paginated
          pageSize={25}
          showSinglePagePagination={page.showSinglePagePagination || page.showMonth}
          paginationLabel={`${subcategory} pages`}
          emptyMessage={page.emptyMessage}
          extraColumns={page.table?.extraColumns || (page.showMonth
            ? [{ key: "month", heading: "Month", render: (site) => site.month }]
            : [
              { key: "pricing", heading: "Free or Paid", render: (site) => site.freeOrPaid },
              { key: "registration", heading: "Registration Requirement", render: (site) => site.registrationRequired },
              { key: "publishing", heading: "Approval / Publishing Status", render: (site) => site.publishingStatus },
              { key: "links", heading: "External Links", render: (site) => site.externalLinksAllowed },
              { key: "verified", heading: "Last Verified", render: (site) => site.lastVerified },
            ])}
        />

        <div className="directory-guide-article directory-guide-article-after">
          {page.afterSections?.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <section>
            <h2>Submission Checklist</h2>
            <ul>
              <li>Review the platform's current policies, format requirements, and fees.</li>
              <li>Use accurate information and publish material you have the right to share.</li>
              <li>Check account, visibility, review, and external-link requirements before submitting.</li>
              <li>Revisit the published item to confirm its visibility and details.</li>
            </ul>
          </section>
          <section id={`${page.id}-faqs`}>
            <h2>Frequently Asked Questions</h2>
            {page.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}
          </section>
          <section><h2>Conclusion</h2><p>{page.conclusion}</p></section>
          {page.relatedPages?.length > 0 && (
            <section aria-label="Related business listing guides">
              <h2>Related Business Listing Guides</h2>
              <ul>{page.relatedPages.map((related) => (
                <li key={related.slug}>
                  <Link to={`/resources/business-listing/${related.slug}`}>{related.label}</Link>
                </li>
              ))}</ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export default MoreSeoSubmissionPage;
