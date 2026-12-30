import {
  editorPickSites as sharedEditorPickSites,
  premiumSponsorSites as sharedPremiumSponsorSites,
} from "./bookmarkingSites";

// Reuse current Editor's Pick data but omit entries whose domains now resolve
// to a for-sale page or whose reachability could not be confirmed in this check.
const unavailableEditorPickDomains = new Set([
  "dealsclassified.online",
  "cityclassified.online",
  "advanced.cityclassified.online",
]);
export const editorPickSites = sharedEditorPickSites.filter((site) => {
  const hostname = new URL(site.url).hostname.replace(/^www\./i, "").toLowerCase();
  return !unavailableEditorPickDomains.has(hostname);
});
export const premiumSponsorSites = [...sharedPremiumSponsorSites];

// Reachability candidates supplied for this page. Submission functionality,
// DA/PA scores, and backlink attributes have not been independently verified.
export const highDaPaBookmarkingSites = [
  "https://linqto.me/",
  "https://bookmarking.info/",
  "https://www.goarticles.info/",
  "https://seokhazanatools.com/",
  "https://samaysawara.in/",
  "https://myseooonline.bookmarking.info/",
  "https://bestseoonline.bookmarking.info/",
  "https://proseo.samaysawara.in/",
  "https://fun.goarticles.info/",
  "https://seologic.seokhazanatools.com/",
  "https://zimtro.com/",
].map((url, index) => ({
  id: "high-da-pa-candidate-" + (index + 1),
  serialNumber: index + 1,
  url,
  month: null,
  listingType: "Reachability candidate; submission functionality unverified",
  verificationStatus: "reachable-candidate",
}));

// These supplied candidates could not be confirmed during the current check.
// They are retained separately for manual review, not presented as reachable.
export const unverifiedHighDaPaBookmarkingSites = [
  "https://bollywoodpasta.com/",
  "https://seopro.bollywoodpasta.com/",
  "https://samayweb.samaysawara.in/",
  "https://local.bollywoodpasta.com/",
  "https://advanced.cityclassified.online",
].map((url, index) => ({
  id: "high-da-pa-review-" + (index + 1),
  url,
  verificationStatus: "unverified",
  reason: "The reachability check could not confirm this URL; manual review is needed.",
}));

// Known domain-for-sale URLs are explicitly excluded from display.
export const excludedDomainForSaleSites = [
  "https://dealsclassified.online",
  "https://www.cityclassified.online",
  "https://dynamic.cityclassified.online/",
  "https://digital.dealsclassified.online/",
  "https://world.dealsclassified.online/",
  "https://prweb.prbookmarking.club/",
].map((url) => ({
  url,
  reason: "Domain-for-sale page; excluded from the listing.",
}));
