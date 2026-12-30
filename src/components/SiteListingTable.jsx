import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";

const DEFAULT_PAGE_SIZE = 25;

function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./i, "");
  } catch {
    return url;
  }
}

function SiteListingTable({
  id,
  title,
  sites,
  listingHeading,
  detailHeading,
  eyebrow = "WEBSITE LIST",
  getDetail,
  getListingLabel,
  badgeLabel,
  searchable = false,
  paginated = false,
  pageSize = DEFAULT_PAGE_SIZE,
  extraColumns = [],
  paginationLabel = "Website list pages",
  showSinglePagePagination = false,
  getSearchText,
  searchPlaceholder = "Search by website domain or URL",
  searchLabel = "Search websites by domain or URL",
  searchOnChange = false,
  emptyMessage,
}) {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const sectionRef = useRef(null);
  const previousPage = useRef(1);

  const filteredSites = useMemo(() => {
    if (!searchQuery) return sites;
    const query = searchQuery.toLowerCase();
    return sites.filter((site) =>
      `${site.url} ${getDomain(site.url)} ${getSearchText?.(site) || ""}`
        .toLowerCase()
        .includes(query)
    );
  }, [getSearchText, searchQuery, sites]);

  const pageCount = paginated
    ? Math.max(1, Math.ceil(filteredSites.length / pageSize))
    : 1;
  const safePage = Math.min(currentPage, pageCount);
  const visibleSites = paginated
    ? filteredSites.slice((safePage - 1) * pageSize, safePage * pageSize)
    : filteredSites;

  useEffect(() => {
    if (previousPage.current !== safePage) {
      previousPage.current = safePage;
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [safePage]);

  const handleSearch = (event) => {
    event.preventDefault();
    setSearchQuery(searchInput.trim());
    setCurrentPage(1);
    requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const goToPage = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, pageCount)));
  };

  const startNumber = filteredSites.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endNumber = Math.min(safePage * pageSize, filteredSites.length);

  return (
    <section className="site-listing-section" id={id} ref={sectionRef}>
      <header className="site-listing-heading">
        <span className="khazana-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </header>

      {searchable && (
        <form className="site-listing-search" onSubmit={handleSearch} role="search">
          <label className="bookmarking-sr-only" htmlFor={`${id}-search`}>
            {searchLabel}
          </label>
          <Search size={19} aria-hidden="true" />
          <input
            id={`${id}-search`}
            type="search"
            value={searchInput}
            onChange={(event) => {
              const value = event.target.value;
              setSearchInput(value);
              if (searchOnChange) {
                setSearchQuery(value.trim());
                setCurrentPage(1);
              }
            }}
            placeholder={searchPlaceholder}
          />
          <button type="submit">Search</button>
        </form>
      )}

      {paginated && (
        <p className="site-listing-count" aria-live="polite">
          {filteredSites.length > 0
            ? "Showing " + startNumber + "-" + endNumber + " of " + filteredSites.length + " listings"
            : "No matching websites were found."}
        </p>
      )}

      <div className="site-listing-table-wrap" role="region" aria-label={`${title} table`} tabIndex={0}>
        <table className={`site-listing-table${extraColumns.length ? " site-listing-table-wide" : ""}`}>
          <thead>
            <tr>
              <th scope="col">S.No.</th>
              <th scope="col">{listingHeading}</th>
              <th scope="col">{detailHeading}</th>
              {extraColumns.map((column) => (
                <th scope="col" key={column.key}>{column.heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visibleSites.map((site) => (
              <tr key={site.id}>
                <td>{site.serialNumber}</td>
                <td>
                  <a
                    className="site-listing-link"
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={site.url}
                  >
                    {getListingLabel?.(site) || getDomain(site.url)}
                  </a>
                  {site.submissionUrl && (
                    <a
                      className="site-listing-submit-link"
                      href={site.submissionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View submission or claim details for {site.name}
                    </a>
                  )}
                  {site.verificationSource && (
                    <a
                      className="site-listing-submit-link"
                      href={site.verificationSource}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Verification source for {site.name}
                    </a>
                  )}
                  {badgeLabel && (
                    <span className={`site-listing-badge ${badgeLabel === "Premium Sponsored" ? "premium" : "featured"}`}>
                      {badgeLabel}
                    </span>
                  )}
                  {site.verificationStatus === "unverified" && (
                    <span className="site-listing-badge unverified">
                      Unverified
                    </span>
                  )}
                </td>
                <td>
                  {getDetail(site) || <span className="site-listing-unspecified">Not supplied</span>}
                </td>
                {extraColumns.map((column) => (
                  <td key={column.key}>{column.render(site)}</td>
                ))}
              </tr>
            ))}
            {visibleSites.length === 0 && (
              <tr>
                <td className="site-listing-empty" colSpan={3 + extraColumns.length}>
                  {emptyMessage || "No matching websites were found. Try another domain or URL."}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {paginated && (pageCount > 1 || showSinglePagePagination) && (
        <nav className="site-pagination" aria-label={paginationLabel}>
          <button
            type="button"
            className="site-pagination-direction"
            onClick={() => goToPage(safePage - 1)}
            disabled={safePage === 1}
          >
            Previous
          </button>
          <div className="site-pagination-pages">
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
              <button
                type="button"
                key={page}
                className={page === safePage ? "active" : ""}
                aria-current={page === safePage ? "page" : undefined}
                aria-label={`Page ${page}`}
                onClick={() => goToPage(page)}
              >
                {page}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="site-pagination-direction"
            onClick={() => goToPage(safePage + 1)}
            disabled={safePage === pageCount}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}

export default SiteListingTable;
