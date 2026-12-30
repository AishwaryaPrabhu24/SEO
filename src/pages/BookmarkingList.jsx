import { Link } from "react-router-dom";
import SiteListingTable from "../components/SiteListingTable";
import {
  bookmarkingListSites,
  editorPickSites,
  premiumSponsorSites,
  unverifiedBookmarkingListSites,
} from "../data/bookmarkingSites";
import "../bookmarking-sites.css";

function BookmarkingList() {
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
          <span aria-current="page">Bookmarking List</span>
        </nav>

        <header className="khazana-detail-heading">
          <span className="khazana-eyebrow">BOOKMARKING RESOURCES</span>
          <h1>Bookmarking Submission Sites List 2026</h1>
        </header>

        <SiteListingTable
          id="bookmarking-list"
          title="Editor's Pick List 2026"
          sites={editorPickSites}
          listingHeading="Editor's Pick Listing"
          detailHeading="Month / Listing Type"
          eyebrow="EDITOR'S PICKS"
          getDetail={(site) => site.month || site.listingType}
          badgeLabel="Editor's Pick"
        />

        <SiteListingTable
          id="bookmarking-list-premium-sponsors"
          title="Premium Sponsor List 2026"
          sites={premiumSponsorSites}
          listingHeading="Premium Sponsor Listing"
          detailHeading="Listing Type"
          eyebrow="PREMIUM SPONSORS"
          getDetail={(site) => site.listingType}
          badgeLabel="Premium Sponsored"
        />

        {bookmarkingListSites.length > 0 ? (
          <SiteListingTable
            id="bookmarking-list-social"
            title="Bookmarking and Content Curation Platforms"
            sites={bookmarkingListSites}
            listingHeading="Platform"
            detailHeading="Platform Type"
            eyebrow="BOOKMARKING LIST"
            getDetail={(site) => site.listingType}
            paginated
            pageSize={25}
          />
        ) : (
          <section className="site-listing-section" id="bookmarking-list-social">
            <header className="site-listing-heading">
              <span className="khazana-eyebrow">BOOKMARKING LIST</span>
              <h2>Social Bookmarking Submission List</h2>
            </header>
            <div className="khazana-empty-resources">
              <h2>No reachability-verified websites available</h2>
              <p>
                {unverifiedBookmarkingListSites.length} supplied URLs are kept
                for manual review. None could be confirmed in the current check.
              </p>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default BookmarkingList;
