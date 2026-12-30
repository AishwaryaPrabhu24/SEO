import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  editorPickSites,
  latestBookmarkingSites,
  premiumSponsorSites,
} from "../data/bookmarkingSites";
import "../bookmarking-sites.css";

function LatestBookmarkingSites() {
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
          <span aria-current="page">Latest New Bookmarking List</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">BOOKMARKING RESOURCES</span>
          <h1>Latest Bookmarking Submission Sites List 2026</h1>
          <p>
            Browse editor picks, premium sponsor listings, and verified
            bookmarking submission websites.
          </p>
        </header>

        <SiteListingTable
          id="editor-pick-list"
          title="Editor's Pick List 2026"
          sites={editorPickSites}
          listingHeading="Editor's Pick Listing"
          detailHeading="Month"
          eyebrow="EDITOR'S PICKS"
          getDetail={(site) => site.month}
          badgeLabel="Editor's Pick"
        />

        <SiteListingTable
          id="premium-sponsor-list"
          title="Premium Sponsor List 2026"
          sites={premiumSponsorSites}
          listingHeading="Premium Sponsor Listing"
          detailHeading="Listing Type"
          eyebrow="VERIFIED SPONSOR LIST"
          getDetail={(site) => site.listingType}
          badgeLabel="Premium Sponsored"
        />

        <SiteListingTable
          id="latest-bookmarking-list"
          title="Latest Bookmarking Submission Sites List 2026"
          sites={latestBookmarkingSites}
          listingHeading="Bookmarking List"
          detailHeading="Month / Listing Type"
          eyebrow="VERIFIED WEBSITE LIST"
          getDetail={(site) => site.month || site.listingType}
          searchable
          paginated
          pageSize={25}
        />
      </div>
    </main>
  );
}

export default LatestBookmarkingSites;
