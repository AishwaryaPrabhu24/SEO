import {
  editorPickSites as suppliedEditorPickSites,
  pendingEditorPickSites as suppliedPendingEditorPickSites,
  premiumSponsorSites as suppliedPremiumSponsorSites,
} from "./canadaClassifiedSites.js";

const verificationDate = "2026-12-29";

const makeSite = (site, index, month = "Dec-26") => ({
  id: `delhi-classified-${index + 1}`,
  serialNumber: index + 1,
  month,
  registrationRequired: "Unknown",
  approvalType: "Platform rules apply; check before submitting",
  verificationStatus: "Verified",
  verificationDate,
  ...site,
});

// Sponsor entries remain separate from recommendations for Delhi classified platforms.
export const editorPickSites = suppliedEditorPickSites.map((site, index) => ({
  ...site,
  id: `delhi-editor-pick-${index + 1}`,
  serialNumber: index + 1,
}));

export const pendingEditorPickSites = suppliedPendingEditorPickSites.map((site) => ({
  ...site,
  verificationStatus: "Pending Verification",
}));

export const unavailableEditorPickSites = [{
  id: "delhi-editor-pick-unavailable-1",
  serialNumber: 1,
  url: "https://www.freeadstime.org/",
  websiteName: "FreeAdsTime",
  month: "Dec-25",
  verificationStatus: "Unavailable",
  verificationDate,
  verificationNote: "The supplied domain did not load during the current check.",
}];

export const premiumSponsorSites = suppliedPremiumSponsorSites.map((site, index) => ({
  ...site,
  id: `delhi-premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  month: "Dec-25",
  listingType: "Premium Sponsored",
  verificationDate,
}));

// Keep every original URL and its check outcome, including entries not suitable for the published list.
const originalChecks = [
  { url: "https://www.click.in/", websiteName: "Click.in", result: "Pending Verification", reason: "A current official result describes free ads, but the supplied domain could not be opened to confirm Delhi support and the live posting flow." },
  { url: "https://www.quikr.com/", websiteName: "Quikr", result: "Verified", category: "General Delhi Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Post an Ad flow; policy review and paid promotion options may apply", reason: "Current India classifieds, Delhi location selection, and Post Free Ad flow confirmed." },
  { url: "https://www.clickindia.com/", websiteName: "ClickIndia", result: "Verified", category: "General Delhi Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Post Now flow; platform moderation may apply", reason: "Current classified categories, Delhi location support, and an active posting flow confirmed." },
  { url: "https://www.locanto.org/", websiteName: "Locanto India", result: "Verified", category: "General Delhi Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Account and platform review may apply", reason: "Delhi city page has active categories and ads and explicitly offers free ad posting." },
  { url: "https://www.vivastreet.co.in/", websiteName: "Vivastreet", result: "Unavailable or Irrelevant", reason: "Redirects to a country selector that does not list an India service." },
  { url: "https://www.craigslist.org/", websiteName: "Craigslist", result: "Unavailable or Irrelevant", reason: "The supplied root redirects to a different country service rather than an India or Delhi listing flow." },
  { url: "https://www.sulekha.com/", websiteName: "Sulekha", result: "Unavailable or Irrelevant", reason: "Active local service-provider discovery was found, but not a general classified advertisement submission platform." },
  { url: "https://www.viewfreeads.com/", websiteName: "ViewFreeAds", result: "Pending Verification", reason: "The supplied domain could not be opened; a current Delhi submission flow could not be confirmed." },
  { url: "https://www.olx.in/delhi_g4058659", websiteName: "OLX India", result: "Verified", category: "General Delhi Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Account required; category limits and optional paid promotion vary", reason: "Supplied Delhi page has active local listings and a Post Ad flow; official seller guidance confirms account-based listing." },
  { url: "https://www.delhincrads.com/", websiteName: "DelhiNCRAds", result: "Verified", category: "Delhi NCR Local Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Submission available; approval timing not stated", reason: "Active site, Delhi/NCR locations, classified categories, and an actual free-ad form confirmed." },
  { url: "https://delhi-dl-in.global-free-classified-ads.com/", websiteName: "Global Free Classified Ads Delhi", result: "Verified", category: "Delhi Local Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Platform moderation may apply", reason: "Delhi-specific active classified page and Add Ad flow confirmed." },
  { url: "https://www.bigadda.in/", websiteName: "BigAdda", result: "Verified", category: "General Delhi Classifieds", submissionType: "Free", registrationRequired: "Unknown", approvalType: "Platform rules apply; approval timing not stated", reason: "Current New Delhi category page shows local ads and the site offers free classified posting." },
  { url: "https://quiko.in/", websiteName: "Quiko", result: "Pending Verification", reason: "The domain response did not establish an active classified service or current Delhi submission flow." },
  { url: "https://www.yalu.in/", websiteName: "Yalu", result: "Pending Verification", reason: "The site could not be opened and a current Delhi listing flow could not be confirmed." },
  { url: "https://indiaconnect.com/", websiteName: "IndiaConnect", result: "Verified", category: "General India Classifieds Supporting Delhi", submissionType: "Unknown", registrationRequired: "Unknown", approvalType: "Publish a listing form confirmed; price and approval rules not clearly stated", reason: "Current classifieds page includes Delhi/New Delhi locations and an active Publish a Listing flow." },
];

export const originalUrlChecks = originalChecks.map((site, index) => ({
  id: `delhi-original-${index + 1}`,
  serialNumber: index + 1,
  month: "Jan-26",
  verificationDate,
  ...site,
}));

const verifiedOriginals = originalChecks
  .filter((site) => site.result === "Verified")
  .map((site) => ({
    url: site.url,
    websiteName: site.websiteName,
    category: site.category,
    submissionType: site.submissionType,
    registrationRequired: site.registrationRequired,
    approvalType: site.approvalType,
    month: "Jan-26",
  }));

const additional = [
  { url: "https://www.delhitrade.in/", websiteName: "DelhiTrade", category: "Delhi NCR Business and Local Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Account dashboard; basic listings free and paid promotion available" },
  { url: "https://citybb.net/en/in/delhi", websiteName: "CityBB Delhi", category: "Delhi Local Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Sign-up and post-an-ad flow; platform rules apply" },
  { url: "https://dekhobecho.com/classified-ads", websiteName: "Dekho Becho", category: "Delhi Buy and Sell Marketplace", submissionType: "Free and Paid", registrationRequired: "Unknown", approvalType: "Post flow confirmed; category-specific fee or review may apply" },
  { url: "https://zumvu.com/marketplace/delhi/", websiteName: "Zumvu Marketplace", category: "Delhi Business and General Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Up to 25 free ads; premium and extended options available" },
  { url: "https://www.clasify.in/", websiteName: "Clasify", category: "Delhi General Classifieds", submissionType: "Free", registrationRequired: "Unknown", approvalType: "Post Free Ad flow; platform rules apply" },
  { url: "https://housing.com/", websiteName: "Housing.com", category: "Delhi Property and Rental Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Owner, agent, or builder submission; listings may be reviewed" },
  { url: "https://www.magicbricks.com/", websiteName: "Magicbricks", category: "Delhi Property and Rental Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "One free property listing; paid packages and checks may apply" },
  { url: "https://www.nobroker.in/", websiteName: "NoBroker", category: "Delhi Property and Rental Listings", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Owner listing flow; optional paid services" },
  { url: "https://www.carwale.com/", websiteName: "CarWale", category: "Delhi Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Vehicle and seller checks; paid options may be offered" },
  { url: "https://www.cardekho.com/", websiteName: "CarDekho", category: "Delhi Vehicle Classifieds", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Seller and vehicle verification may apply" },
  { url: "https://in.indeed.com/hire/post-job?co=IN", websiteName: "Indeed India", category: "Delhi Jobs and Recruitment", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Employer account and Trust & Safety review; paid sponsorship optional" },
  { url: "https://www.apna.co/employer", websiteName: "Apna Employer", category: "Delhi Jobs and Recruitment", submissionType: "Paid", registrationRequired: "Yes", approvalType: "Employer account, city selection, and platform review" },
  { url: "https://www.bikewale.com/addUsedBikes/", websiteName: "BikeWale", category: "Delhi Vehicle Classifieds", submissionType: "Free", registrationRequired: "Yes", approvalType: "Phone verification and listing review may apply" },
  { url: "https://www.workindia.in/post-vacancy/", websiteName: "WorkIndia", category: "Delhi Jobs and Recruitment", submissionType: "Paid", registrationRequired: "Yes", approvalType: "Employer details and plan/payment flow; verification may apply" },
  { url: "https://www.naukri.com/recruit/free-job-posting", websiteName: "Naukri", category: "Delhi Jobs and Recruitment", submissionType: "Free and Paid", registrationRequired: "Yes", approvalType: "Employer account and review; one free post monthly with paid options" },
  { url: "https://www.secondhandbazaar.in/new-delhi", websiteName: "SecondHandBazaar", category: "Delhi Buy and Sell Marketplace", submissionType: "Free", registrationRequired: "No", approvalType: "Guest post flow; platform rules apply" },
];

export const researchedEditorPickSites = additional.slice(0, 9).map((site, index) =>
  makeSite({ ...site, month: "Dec-26" }, index, "Dec-26")
);

export const verifiedDelhiClassifiedSites = [
  ...verifiedOriginals,
  ...additional,
].map((site, index) => makeSite(site, index, site.month || "Dec-26"));

export const generalClassifiedSites = verifiedDelhiClassifiedSites.filter((site) =>
  /general|local classified|buy and sell|business and local/i.test(site.category)
);

export const paidDelhiClassifiedSites = verifiedDelhiClassifiedSites.filter((site) =>
  site.submissionType === "Paid" || site.submissionType === "Free and Paid"
);

export const pendingVerificationSites = [
  ...originalUrlChecks.filter((site) => site.result === "Pending Verification"),
  { url: "https://postadz.com/c/india/new-delhi", websiteName: "PostAdz New Delhi", verificationNote: "Search results describe a Delhi posting flow, but the site could not be independently opened in this check." },
  { url: "https://www.buynsale.in/new-delhi", websiteName: "BuyNSale New Delhi", verificationNote: "Delhi listings appear in search results, but the current submission flow could not be confirmed." },
  { url: "https://www.hellofinders.com/classified/state/delhi", websiteName: "HelloFinders Delhi", verificationNote: "Search result describes free ads, but current site access and submission could not be confirmed." },
  { url: "https://thisismyindia.com/free_ads/delhi.html", websiteName: "ThisIsMyIndia Delhi", verificationNote: "Search result describes Delhi ads, but current site access and submission could not be confirmed." },
  { url: "https://newdelhi100.com/PostClassified.aspx", websiteName: "NewDelhi100", verificationNote: "Search result describes a reviewed post form, but current site access could not be confirmed." },
  { url: "https://myadsindia.com/ads/state/delhi", websiteName: "MyAdsIndia", verificationNote: "Search result describes a Delhi posting flow, but the live submission page could not be independently opened." },
  { url: "https://etacky.com/global_ads_listing?city=Delhi&country=India", websiteName: "Etacky Delhi", verificationNote: "Delhi listings are indexed, but a current working submission form could not be independently confirmed." },
].map((site, index) => ({
  id: site.id || `delhi-pending-${index + 1}`,
  serialNumber: index + 1,
  month: site.month || "Dec-26",
  verificationStatus: "Pending Verification",
  verificationDate,
  ...site,
}));

export const unavailableSites = originalUrlChecks.filter(
  (site) => site.result === "Unavailable or Irrelevant"
);
