const verifiedSearchEngineSubmissionSites = [
  ["google-search-console", "Google Search Console", "https://search.google.com/search-console", "Official search engine webmaster and URL/sitemap tools", "Free", "Google account; site ownership verification", "Submit sitemaps and request crawling; neither guarantees indexing or ranking"],
  ["bing-webmaster-tools", "Bing Webmaster Tools", "https://www.bing.com/webmasters/about", "Official search engine webmaster and URL/sitemap tools", "Free", "Microsoft account; site verification", "Submit sitemaps and inspect URLs; crawling and indexing are not guaranteed"],
  ["free-web-submission", "FreeWebSubmission", "https://www.freewebsubmission.com/", "Third-party submission service and directory list", "Advertised as free; destination coverage is third-party controlled", "Email/site details required", "A third-party service, not an official Google/Bing submission channel; verify destinations"],
  ["exactseek", "ExactSeek", "https://www.exactseek.com/add.html", "Independent search engine and paid rapid-inclusion/listing service", "Free URL option and paid rapid inclusion/listing", "Name and email; verification email required", "Submit URL for review; requires title/meta description and email verification"],
  ["viesearch", "Viesearch", "https://viesearch.com/submit", "Human-curated web directory with submit form", "Pricing not confirmed from accessible form", "Email/account sign-in available", "Website listing is reviewed; it is not an official search engine tool"],
  ["sonicrun", "SonicRun", "https://www.sonicrun.com/freelisting.html", "Independent search engine/directory listing", "Free listing", "Email verification required", "Free listing may take 30 days and is not guaranteed"],
  ["entireweb", "Entireweb", "https://www.entireweb.com/free_submission/webpage/", "Third-party search engine submission service", "Free", "Email address required", "Webpage URL and contact email form; not an official Google/Bing tool"],
  ["active-search-results", "Active Search Results", "https://www.activesearchresults.com/", "Independent search engine with add-website facility", "Pricing not confirmed", "Registration may be required", "Add a Website link is present; listing/ranking is controlled by the service"],
  ["somuch", "SoMuch Web Directory", "https://somuch.com/submit-links/", "General web directory (not a search engine)", "Free queue; paid upgrade available", "Submission form; account requirement not stated", "Free submissions are editorially reviewed and may take weeks"],
  ["anoox", "Anoox", "https://www.anoox.com/add_for_indexing_free.php", "Independent search engine URL submission", "Free", "Email confirmation required", "Submit a site URL for indexing in Anoox; listing is not a Google/Bing submission"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus], index) => ({
  id, serialNumber: index + 1, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus,
  externalLinksAllowed: "Website URL is the submitted item; no backlink attribute claim", month: "Jan-26", lastVerified: "2026-12-29", verificationStatus: "Verified",
}));

export { verifiedSearchEngineSubmissionSites };
