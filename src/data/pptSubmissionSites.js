const verifiedPptSites = [
  ["slideserve", "SlideServe", "https://www.slideserve.com/upload", "Presentation sharing; PPT, PPS, PPTX supported", "Free account; Pro plan for selected limits/features", "Yes; free account", "Upload and publish; public, private, or unlisted visibility; processing may take minutes", "Public share links and embeds supported; attributes not checked"],
  ["zoho-show", "Zoho Show", "https://www.zoho.com/show/", "Presentation editor and publishing platform; imports PPT/PPTX", "Free account availability; plan limits not confirmed", "Yes; Zoho account", "Import PPT/PPTX; publishing to anyone on the web is an explicit option; default is private", "Public publish URL and embed supported; attributes not checked"],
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

export { verifiedPptSites };
