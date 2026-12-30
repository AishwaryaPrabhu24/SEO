const verifiedPdfSites = [
  ["tiiny", "Tiiny Host", "https://tiiny.host/pdf-upload/", "PDF upload and public link hosting", "Free to start; plan limits apply", "Unknown from the accessible upload page", "Upload PDF and generate a share link; public search indexing not confirmed", "Share URL supported; PDF link attributes are not applicable"],
  ["pdffiller", "SlideServe", "https://www.slideserve.com/upload", "Presentation/document publisher with PDF uploads", "Free account; Pro plan for selected limits/features", "Yes; free account", "Upload PDF; choose public or private/unlisted; processing may take minutes", "Public share link and embed supported; attributes not checked"],
  ["slideshare", "SlideShare", "https://www.slideshare.net/upload", "PDF document and presentation publishing", "Plan details not verified", "Yes; sign-in required", "PDF upload form is available; account and content rules apply", "Embed/share supported; attributes not checked"],
  ["speakerdeck", "Speaker Deck", "https://speakerdeck.com/", "PDF-to-public-presentation publishing", "Free account; Pro features are paid", "Yes; account and email confirmation", "Upload PDF, set title/category/visibility, then save; public decks viewable without account", "Share and embed supported; attributes not checked"],
].map(([id, name, url, platformType, freeOrPaid, registrationRequired, publishingStatus, externalLinksAllowed], index) => ({
  id,
  serialNumber: index + 1,
  name,
  url,
  platformType,
  freeOrPaid,
  registrationRequired,
  publishingStatus,
  externalLinksAllowed,
  lastVerified: "2026-12-29",
  verificationStatus: "Verified",
}));

export { verifiedPdfSites };
