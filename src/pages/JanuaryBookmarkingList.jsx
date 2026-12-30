import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  januaryEditorPickSites,
  januaryNewlyResearchedSites,
  januaryPremiumSponsorSites,
  januarySocialBookmarkingSites,
} from "../data/januaryBookmarkingSites";
import "../bookmarking-sites.css";

function JanuaryBookmarkingList() {
  return (
    <main className="khazana-detail-page bookmarking-sites-page">
      <div className="khazana-detail-container">
        <nav className="khazana-breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/resources">Resources</Link>
          <span aria-hidden="true">/</span>
          <Link to="/resources/bookmarking">Bookmarking</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">January Bookmarking List</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">BOOKMARKING RESOURCES</span>
          <h1>January Social Bookmarking Submission Sites List 2026</h1>
          <p>
            Explore the January 2026 social bookmarking submission websites,
            including editor&apos;s picks, premium sponsored listings, and regular
            bookmarking websites.
          </p>
        </header>

        <SiteListingTable
          id="january-editor-picks"
          title="Editor's Pick List 2026"
          sites={januaryEditorPickSites}
          listingHeading="Editor's Pick Website"
          detailHeading="Month"
          eyebrow="EDITOR'S PICKS"
          getDetail={(site) => site.month}
          badgeLabel="Editor's Pick"
        />

        <SiteListingTable
          id="january-premium-sponsors"
          title="Premium Sponsor List"
          sites={januaryPremiumSponsorSites}
          listingHeading="Premium Sponsor Listing"
          detailHeading="Listing Type"
          eyebrow="PREMIUM SPONSORS"
          getDetail={(site) => site.listingType}
          badgeLabel="Premium Sponsored"
        />

        <SiteListingTable
          id="january-social-bookmarking"
          title="Social Bookmarking Submission List 2026"
          sites={januarySocialBookmarkingSites}
          listingHeading="Social Bookmarking Website"
          detailHeading="Platform Category / Listing Type"
          eyebrow="JANUARY 2026 LIST"
          getDetail={(site) =>
            [site.category, site.month, site.listingType].filter(Boolean).join(" · ")
          }
          paginated
          pageSize={10}
        />
      </div>
    </main>
  );
}

export default JanuaryBookmarkingList;
