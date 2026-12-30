import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  excludedDomainForSaleSites,
  highDaPaBookmarkingSites,
  premiumSponsorSites,
  unverifiedHighDaPaBookmarkingSites,
} from "../data/highDaPaBookmarkingSites";
import "../bookmarking-sites.css";

function HighDaPaBookmarkingList() {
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
          <span aria-current="page">High DA PA Bookmarking List</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">BOOKMARKING RESOURCES</span>
          <h1>High DA PA Social Bookmarking Submission Sites List 2026</h1>
          <p>
            Browse the supplied reachability candidates. Submission
            functionality has not been confirmed for every candidate, and no
            DA/PA scores or backlink attributes are asserted.
          </p>
          
        </header>

        <SiteListingTable
          id="high-da-pa-editor-picks"
          title="Editor's Pick List 2026"
          sites={editorPickSites}
          listingHeading="Editor's Pick Website"
          detailHeading="Month / Listing Type"
          eyebrow="EDITOR'S PICKS"
          getDetail={(site) => site.month || site.listingType}
          badgeLabel="Editor's Pick"
        />

        <SiteListingTable
          id="high-da-pa-premium-sponsors"
          title="Premium Sponsor List 2026"
          sites={premiumSponsorSites}
          listingHeading="Premium Sponsor Website"
          detailHeading="Listing Type"
          eyebrow="PREMIUM SPONSORS"
          getDetail={(site) => site.listingType}
          badgeLabel="Premium Sponsored"
        />

        <SiteListingTable
          id="high-da-pa-social-bookmarking"
          title="High DA PA Social Bookmarking Submission Sites List 2026"
          sites={highDaPaBookmarkingSites}
          listingHeading="Website URL"
          detailHeading="Month / Listing Type"
          eyebrow="REACHABILITY CANDIDATES"
          getDetail={(site) => site.listingType}
          paginated
          pageSize={10}
        />
      </div>
    </main>
  );
}

export default HighDaPaBookmarkingList;
