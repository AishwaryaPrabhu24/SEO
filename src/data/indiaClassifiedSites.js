import {
  editorPickSites as suppliedEditorPickSites,
  pendingEditorPickSites as suppliedPendingEditorPickSites,
  premiumSponsorSites as suppliedPremiumSponsorSites,
} from "./canadaClassifiedSites.js";

const verificationDate = "2026-12-29";
const makeSite = (site, index, month = "Dec-26") => ({
  id: `india-classified-${index + 1}`,
  serialNumber: index + 1,
  month,
  registrationRequired: "Unknown",
  verificationStatus: "Verified",
  verificationDate,
  ...site,
});

export const editorPickSites = suppliedEditorPickSites.map((site, index) => ({
  ...site,
  id: `india-editor-pick-${index + 1}`,
  serialNumber: index + 1,
}));

export const pendingEditorPickSites = suppliedPendingEditorPickSites.map((site) => ({
  ...site,
  verificationStatus: "Pending Verification",
}));

export const unavailableEditorPickSites = [{
  id: "india-editor-pick-unavailable-1",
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
  id: `india-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  month: "Dec-25",
  listingType: "Premium Sponsored",
  verificationDate,
}));

const supplied = [
  { url: "https://www.sulekha.com/", websiteName: "Sulekha", category: "Indian Business and Service Listings", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Business profile submission; identity and documents may be reviewed for lead access" },
  { url: "https://www.locanto.org/", websiteName: "Locanto India", category: "General India Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Email confirmation; optional paid visibility and category options" },
  { url: "https://www.clickindia.com/", websiteName: "ClickIndia", category: "General India Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Post Your Requirement flow; moderation rules apply" },
  { url: "https://www.quikr.com/", websiteName: "Quikr", category: "General India Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Post Free Ad flow; paid promotion is optional and policy checks apply" },
  { url: "https://www.olx.in/", websiteName: "OLX India", category: "General India Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Account required; category limits and paid options vary" },
  { url: "https://www.click.in/", websiteName: "Click.in", category: "General India Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Post your Ad flow; listings are advertised as free for 60 days" },
];

const additional = [
  { url: "https://housing.com/", websiteName: "Housing.com", category: "Indian Property Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Owner, agent, or builder listing flow; property details are reviewed before activation" },
  { url: "https://www.magicbricks.com/", websiteName: "Magicbricks", category: "Indian Property Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "One free listing is available; later listings may require a package" },
  { url: "https://www.nobroker.in/", websiteName: "NoBroker", category: "Indian Property Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Owner listing flow; optional paid services and plans" },
  { url: "https://www.carwale.com/", websiteName: "CarWale", category: "Indian Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Car ad review; free private listing and paid promotion options" },
  { url: "https://www.cardekho.com/", websiteName: "CarDekho", category: "Indian Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Seller details and vehicle are verified before listing" },
  { url: "https://www.indiahaan.com/", websiteName: "IndiaHaan", category: "General India Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "New account can be created while submitting; site says ads publish without manual review when compliant" },
  { url: "https://buyernear.in/", websiteName: "BuyerNear", category: "Indian Buy and Sell Marketplace", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "List Your Ad flow; premium visibility options are available" },
  { url: "https://www.wait4ads.com/", websiteName: "Wait4Ads", category: "General India Classifieds", submissionType: "Free", registrationRequired: "No", approvalType: "Post form is available; site FAQ says ads are manually reviewed" },
  { url: "https://tradejodo.com/", websiteName: "TradeJodo", category: "Indian Buy and Sell Marketplace", submissionType: "Free", registrationRequired: "Unknown", approvalType: "Post Ad flow and India categories confirmed; account and review steps not clearly documented" },
  { url: "https://www.fakdoo.com/", websiteName: "Fakdoo", category: "General India Classifieds", submissionType: "Free and Paid", registrationRequired: "Unknown", approvalType: "Free Post flow is available; paid ad packages also appear on site" },
  { url: "https://www.muamat.com/", websiteName: "Muamat India", category: "General India Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "India city pages and Post Free Ad flow; account required to post" },
];

export const verifiedIndiaClassifiedSites = [
  ...supplied.map((site, index) => makeSite(site, index, site.month)),
  ...additional.map((site, index) => makeSite(site, supplied.length + index)),
];

export const pendingVerificationSites = [
  ["https://unolist.in/", "Unolist", "The site could not be opened; active India ad submission could not be confirmed."],
  ["https://www.dewalist.com/india/", "Dewalist India", "The supplied India page could not be opened; current posting flow remains unconfirmed."],
  ["https://www.viewfreeads.com/", "ViewFreeAds", "The domain could not be opened and current India submission functionality could not be confirmed."],
  ["https://www.justlanded.com/", "Just Landed", "The supplied domain could not be opened; current India classified submission was not confirmed."],
  ["https://classi4u.com/", "Classi4U", "The site could not be opened; current India listings and submission flow were not confirmed."],
  ["https://www.adpost.com/", "Adpost", "The supplied domain could not be opened; current India posting eligibility could not be confirmed."],
].map(([url, websiteName, verificationNote], index) => ({
  id: `india-pending-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName,
  verificationStatus: "Pending Verification",
  verificationDate,
  verificationNote,
}));

export const paidIndiaClassifiedSites = verifiedIndiaClassifiedSites.filter(
  (site) => site.submissionType === "Paid" || site.submissionType === "Free and Paid"
);

export const unavailableSites = [
  { id: "india-unavailable-1", url: "https://www.vivastreet.co.in/", websiteName: "Vivastreet India", verificationStatus: "Unavailable", verificationDate, verificationNote: "Redirects to a general country selector that lists no India service." },
  { id: "india-unavailable-2", url: "https://www.craigslist.org/", websiteName: "Craigslist", verificationStatus: "Unavailable", verificationDate, verificationNote: "The supplied root redirects to a Malaysia Craigslist page, not an India platform." },
];
