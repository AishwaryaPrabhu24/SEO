import { premiumSponsorSites as suppliedPremiumSponsorSites } from "./australiaClassifiedSites.js";

const verificationDate = "2026-12-29";
const makeSite = (site, serialNumber, month = "Dec-26") => ({
  id: `canada-classified-${serialNumber}`,
  serialNumber,
  month,
  registrationRequired: "Unknown",
  verificationStatus: "Verified",
  verificationDate,
  ...site,
});

export const editorPickSites = [
  makeSite({
    url: "https://zimtro.com/",
    websiteName: "Zimtro",
    month: "Dec-25",
    listingType: "Supplied sponsor entry; India-focused classifieds",
    pricingType: "Not confirmed",
    registrationRequired: "Unknown",
    verificationNote: "The supplied homepage and active classified listings loaded. This is a sponsor entry, not a Canadian platform recommendation.",
  }, 1, "Dec-25"),
];

export const pendingEditorPickSites = [
  "https://www.yookalo.com/", "https://www.findermaster.com/", "https://www.wallclassifieds.com/",
  "https://www.classifiedsfactor.com/", "https://www.h1ad.com/", "https://www.advertiseera.com/",
  "https://www.rectanglead.com", "https://ads.shopolop.com", "https://ad.ologames.com",
  "https://ads.digitalmarketinghints.com", "https://blog.shopolop.com", "https://www.ologames.com",
  "https://blog.freeadstime.org", "https://blog.yookalo.com/", "https://articles.h1ad.com",
  "https://story.wallclassifieds.com", "https://article.classifiedsfactor.com", "https://blogs.findermaster.com/",
  "https://article.advertiseera.com/", "https://www.howcube.com/", "https://www.bloggersroad.com",
].map((url, index) => ({
  id: `canada-editor-pick-pending-${index + 1}`,
  serialNumber: index + 2,
  url,
  websiteName: new URL(url).hostname.replace(/^www\./, ""),
  month: "Dec-25",
  verificationStatus: "Pending Verification",
  verificationDate,
  verificationNote: "Current working status could not be confirmed; withheld from the clickable table.",
}));

export const premiumSponsorSites = suppliedPremiumSponsorSites.map((site, index) => ({
  ...site,
  id: `canada-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  month: "Dec-25",
  verificationDate,
}));

const supplied = [
  { url: "https://canada.global-free-classified-ads.com/", websiteName: "Global Free Classified Ads Canada", category: "General Canadian Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Platform moderation may apply" },
  { url: "https://www.locanto.ca/", websiteName: "Locanto Canada", category: "General Canadian Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Platform review may apply" },
  { url: "https://toronto.craigslist.org/", websiteName: "Craigslist Toronto", category: "General Canadian Classifieds", submissionType: "Free and Paid", registrationRequired: "Unknown", month: "Jan-26", approvalType: "Posting rules and category fees vary" },
  { url: "https://www.supplypost.com/", websiteName: "Supply Post", category: "Heavy Equipment and Commercial Trucks", submissionType: "Paid", registrationRequired: "Unknown", month: "Jan-26", approvalType: "Review and listing terms may apply" },
  { url: "https://www.marketlister.ca/", websiteName: "MarketLister", category: "General Canadian Classifieds", submissionType: "Free", registrationRequired: "Yes", month: "Jan-26", approvalType: "Manual review before publication" },
  { url: "https://www.nlclassifieds.com/", websiteName: "NL Classifieds", category: "Local Newfoundland Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", month: "Jan-26", approvalType: "Moderation; commercial terms vary" },
];

const additional = [
  { url: "https://www.kijiji.ca/", websiteName: "Kijiji", category: "General Canadian Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Category rules and visibility options vary" },
  { url: "https://www.lespac.com/", websiteName: "LesPAC", category: "Quebec Local Classifieds", submissionType: "Free and Paid", registrationRequired: "No", approvalType: "Email confirmation; paid categories and options" },
  { url: "https://classifieds.ca/", websiteName: "Classifieds.ca", category: "General Canadian Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Quick review before publication" },
  { url: "https://snipo.ca/", websiteName: "Snipo", category: "Canadian Buy and Sell Marketplace", submissionType: "Free", registrationRequired: "Yes", approvalType: "Platform rules apply" },
  { url: "https://fsbo.ca/", websiteName: "FSBO.ca", category: "Canadian Property and General Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Platform rules apply" },
  { url: "https://www.autotrader.ca/", websiteName: "AutoTrader.ca", category: "Canadian Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Private and commercial listing terms differ" },
  { url: "https://www.adsthumb.com/ca", websiteName: "AdsThumb Canada", category: "Canadian Business and General Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Platform review may apply" },
  { url: "https://fliku.com/", websiteName: "Fliku", category: "Canadian Buy and Sell Marketplace", submissionType: "Free", registrationRequired: "Yes", approvalType: "Manual moderation and reporting" },
  { url: "https://fiva.ca/", websiteName: "Fiva", category: "Canadian Local Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Phone check on first ad; category limits and paid promotions" },
  { url: "https://eclassify.ca/canada/", websiteName: "eClassify Canada", category: "General Canadian Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Posting policy review; jobs, services, property, and dealer listings may be paid" },
];

export const verifiedCanadaClassifiedSites = [
  ...supplied.map((site, index) => makeSite(site, index + 1, site.month)),
  ...additional.map((site, index) => makeSite(site, supplied.length + index + 1)),
];

export const pendingVerificationSites = [
  ["https://www.adpost.com/ca", "Adpost Canada", "Submission flow not confirmed"],
  ["https://www.used.ca/", "Used.ca", "Current posting flow not confirmed"],
  ["https://www.oodle.com/", "Oodle", "Current Canada posting eligibility unclear"],
  ["https://www.classifiedads.com/", "ClassifiedAds.com", "Current site and Canadian submission flow not confirmed"],
  ["https://ca.sellbuystuffs.com/", "SellBuyStuffs Canada", "Current posting flow not confirmed"],
  ["https://www.montreallisting.ca/", "Montreal Listing", "Current site and posting flow not confirmed"],
  ["https://avcanada.ca/", "AvCanada", "Current classifieds submission flow not confirmed"],
  ["https://canada-cn.geebo.com/", "Geebo Canada", "Canadian submission eligibility not confirmed"],
  ["https://www.justlanded.com/", "Just Landed", "Current Canadian classified submission flow not confirmed"],
  ["https://www.adlandpro.com/", "AdlandPro", "Candidate discovered in research; Canadian posting flow not confirmed"],
  ["https://www.varagesale.com/", "VarageSale", "Canadian communities found; current open posting flow not confirmed"],
  ["https://en.canadian.ca/", "Canadian.ca", "Official listing and ad flow found in search results, but the site could not be opened directly during this check"],
].map(([url, websiteName, verificationNote], index) => ({
  id: `canada-pending-${index + 1}`,
  serialNumber: index + 1,
  url,
  websiteName,
  verificationStatus: "Pending Verification",
  verificationDate,
  verificationNote,
}));

export const paidCanadaClassifiedSites = verifiedCanadaClassifiedSites.filter((site) =>
  site.submissionType === "Paid" || site.submissionType === "Free and Paid"
);

export const unavailableSites = [
  {
    id: "canada-editor-pick-unavailable-1",
    url: "https://www.freeadstime.org/",
    websiteName: "FreeAdsTime",
    verificationStatus: "Unavailable",
    verificationDate,
    verificationNote: "Supplied Editor's Pick domain was identified as inactive during the prior URL checks; excluded from the clickable table.",
  },
];
