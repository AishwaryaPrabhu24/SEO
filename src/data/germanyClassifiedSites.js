import {
  editorPickSites as suppliedEditorPickSites,
  pendingEditorPickSites as suppliedPendingEditorPickSites,
  premiumSponsorSites as suppliedPremiumSponsorSites,
} from "./canadaClassifiedSites.js";

const verificationDate = "2026-12-29";
const makeSite = (site, index, month = "Dec-26") => ({
  id: `germany-classified-${index + 1}`,
  serialNumber: index + 1,
  month,
  registrationRequired: "Unknown",
  verificationStatus: "Verified",
  verificationDate,
  ...site,
});

export const editorPickSites = suppliedEditorPickSites.map((site, index) => ({
  ...site,
  id: `germany-editor-pick-${index + 1}`,
  serialNumber: index + 1,
}));

export const pendingEditorPickSites = suppliedPendingEditorPickSites.map((site) => ({
  ...site,
  verificationStatus: "Pending Verification",
}));

export const unavailableEditorPickSites = [{
  id: "germany-editor-pick-unavailable-1",
  serialNumber: 1,
  url: "https://www.freeadstime.org/",
  websiteName: "FreeAdsTime",
  month: "Dec-25",
  verificationStatus: "Unavailable",
  verificationDate,
  verificationNote: "The supplied domain did not load during the URL check.",
}];

export const premiumSponsorSites = suppliedPremiumSponsorSites.map((site, index) => ({
  ...site,
  id: `germany-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  month: "Dec-25",
  listingType: "Premium Sponsored",
  verificationDate,
}));

const supplied = [
  { url: "https://www.locanto.de/", websiteName: "Locanto Germany", category: "General Germany Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Posting is available; category rules and moderation apply" },
  { url: "https://germany.global-free-classified-ads.com/", websiteName: "Global Free Classified Ads Germany", category: "General Germany Classifieds", submissionType: "Free", registrationRequired: "Unknown", month: "Jan-26", approvalType: "Ad submission is available; approval timing not confirmed" },
  { url: "https://www.markt.de/", websiteName: "markt.de", category: "General Germany Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Ad submission is available; paid promotional options may apply" },
];

const additional = [
  { url: "https://www.kleinanzeigen.de/", websiteName: "Kleinanzeigen", category: "General Germany Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Account required; paid options and category limits apply" },
  { url: "https://www.quoka.de/", websiteName: "Quoka", category: "General Germany Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Usually published quickly; manual checks can take up to 48 hours in some categories" },
  { url: "https://www.dsble.de/", websiteName: "Das Schwarze Brett (DSB)", category: "Local Classified Websites", submissionType: "Free and Paid", registrationRequired: "No", approvalType: "Private listings can be posted without an account; premium promotion is optional" },
  { url: "https://www.mobile.de/", websiteName: "mobile.de", category: "German Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Seller account and vehicle listing terms apply" },
  { url: "https://www.autoscout24.de/", websiteName: "AutoScout24 Germany", category: "German Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Marketplace listing flow; package terms may vary" },
  { url: "https://doskio.de/de", websiteName: "Doskio", category: "General Germany Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Listings receive a platform check; paid promotion is optional" },
  { url: "https://www.anzg.de/lokal/", websiteName: "Lokal-Anzeigen", category: "Local Classified Websites", submissionType: "Free", registrationRequired: "Yes", approvalType: "Free registration; platform posting rules apply" },
  { url: "https://ilovefrankfurt.com/en/post-an-ad", websiteName: "I Love Frankfurt", category: "City-Specific Classified Websites", submissionType: "Free", registrationRequired: "Yes", approvalType: "Account required; submitted ads are reviewed" },
  { url: "https://de.wropo.com/", websiteName: "Wropo Germany", category: "General Germany Classifieds", submissionType: "Free", registrationRequired: "Unknown", approvalType: "Post-an-ad flow is available; review and registration details not confirmed" },
  { url: "https://www.ebay.de/", websiteName: "eBay Germany", category: "German Buy and Sell Marketplace", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Seller account required; listing and fee rules vary by category" },
];

export const verifiedGermanyClassifiedSites = [
  ...supplied.map((site, index) => makeSite(site, index, site.month)),
  ...additional.map((site, index) => makeSite(site, supplied.length + index)),
];

export const pendingVerificationSites = [
  ["https://www.findix.de/", "findix.de", "The supplied domain did not load; current Germany posting flow could not be confirmed."],
  ["https://www.justlanded.com/", "Just Landed", "The supplied page could not be opened and a current Germany ad submission flow was not confirmed."],
  ["https://vooxee.com/", "Vooxee", "The site has classified-style content, but current support for German locations and submissions was not confirmed."],
  ["https://www.obszone.com/", "Obszone", "The site is accessible, but Germany-specific listing support was not confirmed."],
].map(([url, websiteName, verificationNote], index) => ({
  id: `germany-pending-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName,
  verificationStatus: "Pending Verification",
  verificationDate,
  verificationNote,
}));

export const paidGermanyClassifiedSites = verifiedGermanyClassifiedSites.filter(
  (site) => site.submissionType === "Paid" || site.submissionType === "Free and Paid"
);

export const unavailableSites = [
  { id: "germany-unavailable-1", url: "https://www.laendleanzeiger.at/", websiteName: "Ländle Anzeiger", verificationStatus: "Unavailable", verificationDate, verificationNote: "Active marketplace is focused on Austria/Vorarlberg, not Germany." },
  { id: "germany-unavailable-2", url: "https://de.trovit.com/", websiteName: "Trovit Germany", verificationStatus: "Unavailable", verificationDate, verificationNote: "A listing aggregator; direct classified submission was not found." },
  { id: "germany-unavailable-3", url: "https://www.mitula.de/", websiteName: "Mitula Germany", verificationStatus: "Unavailable", verificationDate, verificationNote: "A property search aggregator; direct ad submission was not found." },
  { id: "germany-unavailable-4", url: "https://www.muamat.com/", websiteName: "Muamat", verificationStatus: "Unavailable", verificationDate, verificationNote: "Current classifieds and posting are India-focused." },
  { id: "germany-unavailable-5", url: "https://www.olx.com.lb/", websiteName: "OLX Lebanon", verificationStatus: "Unavailable", verificationDate, verificationNote: "The supplied URL is Lebanon-specific and does not establish Germany support." },
  { id: "germany-unavailable-6", url: "http://www.search-belgium.com/", websiteName: "Search Belgium", verificationStatus: "Unavailable", verificationDate, verificationNote: "Belgium-specific domain; no Germany classified submission support was confirmed." },
  { id: "germany-unavailable-7", url: "https://www.usednanaimo.com/", websiteName: "Used Nanaimo", verificationStatus: "Unavailable", verificationDate, verificationNote: "Redirects to a Canadian marketplace, not a Germany classified platform." },
  { id: "germany-unavailable-8", url: "https://craigslist.org/", websiteName: "Craigslist", verificationStatus: "Unavailable", verificationDate, verificationNote: "The supplied root redirected to a non-Germany local Craigslist site." },
];
