const checkedOn = "2026-12-29";

const makeSite = (site, index, month = "Jan-26") => ({
  id: site.id || `australia-classified-${index + 1}`,
  serialNumber: index + 1,
  month,
  verificationDate: checkedOn,
  verificationStatus: "verified",
  registrationRequired: "Check platform",
  ...site,
});

const suppliedEditorPickUrls = [
  "https://www.freeadstime.org/", "https://www.yookalo.com/", "https://www.findermaster.com/",
  "https://www.wallclassifieds.com/", "https://www.classifiedsfactor.com/", "https://www.h1ad.com/",
  "https://www.advertiseera.com/", "https://www.rectanglead.com", "https://ads.shopolop.com",
  "https://ad.ologames.com", "https://ads.digitalmarketinghints.com", "https://blog.shopolop.com",
  "https://www.ologames.com", "https://blog.freeadstime.org", "https://blog.yookalo.com/",
  "https://articles.h1ad.com", "https://story.wallclassifieds.com", "https://article.classifiedsfactor.com",
  "https://blogs.findermaster.com/", "https://article.advertiseera.com/", "https://www.howcube.com/",
  "https://www.bloggersroad.com", "https://zimtro.com/",
];

export const editorPickSites = [
  makeSite({ url: suppliedEditorPickUrls[22], websiteName: "Zimtro", month: "Dec-25", listingType: "Supplied sponsor entry; India-focused classifieds", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "verified", verificationNote: "Current classifieds homepage and listings loaded." }, 0, "Dec-25"),
  makeSite({ url: "https://www.pusher.com.au/", websiteName: "Pusher", month: "Dec-26", listingType: "Australian classifieds", pricingType: "Free posting", registrationRequired: "Account required", approvalType: "Moderation may apply", verificationNote: "Homepage shows current Australian ads and an active post-ad flow." }, 1, "Dec-26"),
  makeSite({ url: "https://www.ebay.com.au/", websiteName: "eBay Australia", month: "Dec-26", listingType: "Australian marketplace", pricingType: "Free for eligible casual sellers; fees and exceptions apply", registrationRequired: "Seller account required", verificationNote: "Current AU marketplace and official seller listing guidance confirmed." }, 2, "Dec-26"),
  makeSite({ url: "https://www.etsy.com/au/", websiteName: "Etsy Australia", month: "Dec-26", listingType: "Australian creative marketplace", pricingType: "Paid listing and transaction fees", registrationRequired: "Account and shop setup required", verificationNote: "AU homepage and official seller setup flow confirmed." }, 3, "Dec-26"),
  makeSite({ url: "https://www.vinted.com.au/", websiteName: "Vinted Australia", month: "Dec-26", listingType: "Australian resale marketplace", pricingType: "No seller listing fee; buyer and optional service fees may apply", registrationRequired: "Account required", verificationNote: "AU catalogue and Sell now flow confirmed." }, 4, "Dec-26"),
  makeSite({ url: "https://www.depop.com/", websiteName: "Depop", month: "Dec-26", listingType: "Fashion resale marketplace available in Australia", pricingType: "No seller fee for AU sellers; processing and optional promotion fees may apply", registrationRequired: "Account required", verificationNote: "Current marketplace and official sell flow confirmed; Depop states Australia is supported." }, 5, "Dec-26"),
  makeSite({ url: "https://www.quikr.com/", websiteName: "Quikr", month: "Dec-26", listingType: "India classifieds marketplace", pricingType: "Free ad option; paid promotion available", registrationRequired: "Account required", verificationNote: "Current India classifieds homepage displays Post Free Ad." }, 6, "Dec-26"),
  makeSite({ url: "https://www.olx.in/", websiteName: "OLX India", month: "Dec-26", listingType: "India classifieds marketplace", pricingType: "Free and paid options vary by category", registrationRequired: "Account required", verificationNote: "Current India classified listings and Post Ad flow confirmed." }, 7, "Dec-26"),
  makeSite({ url: "https://www.trademe.co.nz/", websiteName: "Trade Me", month: "Dec-26", listingType: "New Zealand marketplace and classifieds", pricingType: "Fees vary by listing category and options", registrationRequired: "Account required", verificationNote: "Current listings and Start a listing flow confirmed." }, 8, "Dec-26"),
  makeSite({ url: "https://www.gumtree.com/", websiteName: "Gumtree UK", month: "Dec-26", listingType: "United Kingdom classifieds marketplace", pricingType: "Varies by listing category", registrationRequired: "Account required", verificationNote: "The UK URL redirects to the current Gumtree UK site, which displays Post an ad and active categories." }, 9, "Dec-26"),
];

export const pendingEditorPickSites = suppliedEditorPickUrls.slice(1, 22).map((url, index) => ({
  id: `editor-pick-pending-${index + 1}`,
  serialNumber: index + 1,
  url,
  month: "Dec-25",
  websiteName: new URL(url).hostname.replace(/^www\./, ""),
  listingType: "Supplied sponsor entry",
  pricingType: "Not confirmed",
  registrationRequired: "Not confirmed",
  verificationStatus: "pending",
  verificationDate: checkedOn,
  verificationNote: "The current site could not be confirmed as reachable during this check.",
}));

export const premiumSponsorSites = [
  { url: "https://www.adsthumb.com/", websiteName: "AdsThumb", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://voimeet.com/", websiteName: "Voimeet", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://www.adniro.com/", websiteName: "Adniro", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://animead.com/", websiteName: "AnimeAd", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://www.adquickly.com/", websiteName: "Ad Quickly", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://www.spotmybusiness.com/", websiteName: "SpotMyBusiness", listingType: "Premium Sponsored", verificationStatus: "verified" },
  { url: "https://adkii.com/", websiteName: "AdKii", listingType: "Premium Sponsored", verificationStatus: "verified" },
].map((site, index) => makeSite(site, index, "Dec-25"));

const suppliedAustraliaSites = [
  { url: "https://www.thewestclassifieds.com.au/", websiteName: "The West Classifieds", listingType: "General and local classifieds", pricingType: "Paid options; category pricing varies", registrationRequired: "Yes to place an ad", submissionUrl: "https://placeanad.thewestclassifieds.com.au/wanauth/AddIUserForm.jsf" },
  { url: "https://www.locanto.com.au/", websiteName: "Locanto Australia", listingType: "General Australian classifieds", pricingType: "Free basic ads; paid options", registrationRequired: "Account required to post" },
  { url: "https://www.gumtree.com.au/", websiteName: "Gumtree Australia", listingType: "General marketplace and classifieds", pricingType: "Free and paid options by category", registrationRequired: "Account required to post" },
  { url: "https://www.hotfrog.com.au/", websiteName: "Hotfrog Australia", listingType: "Australian business listings", pricingType: "Not confirmed", registrationRequired: "Account required" },
  { url: "https://au.global-free-classified-ads.com/", websiteName: "Global Free Classified Ads Australia", listingType: "Australian general classifieds", pricingType: "Free ad option", registrationRequired: "Registration available; confirm at submission" },
  { url: "https://www.auclassifieds.com.au/", websiteName: "AU Classifieds", listingType: "Australian marketplace and classifieds", pricingType: "Free standard ads in many categories", registrationRequired: "Yes" },
  { url: "https://www.cavalletti.com.au/", websiteName: "Cavalletti", listingType: "Australian equestrian classifieds", pricingType: "Not confirmed", registrationRequired: "Yes" },
  { url: "https://www.buysearchsell.com.au/", websiteName: "Buy Search Sell", listingType: "Australian marketplace and classifieds", pricingType: "Not confirmed", registrationRequired: "Yes" },
  { url: "https://dealin.com.au/", websiteName: "Dealin", listingType: "Australian general marketplace and classifieds", pricingType: "Free marketplace listings; fees in some categories", registrationRequired: "Yes" },
  { url: "https://www.tradingpost.com.au/", websiteName: "Tradingpost", listingType: "Australian marketplace and classifieds", pricingType: "Free in many categories; paid in some", registrationRequired: "Yes", approvalType: "Human review before publication" },
  { url: "https://directory.com.au/", websiteName: "Directory.com.au", listingType: "Australian business listings", pricingType: "Free and paid tiers", registrationRequired: "Yes", approvalType: "Manual review" },
  { url: "https://www.superpages.com.au/", websiteName: "Superpages Australia", listingType: "Australian local business listings", pricingType: "Not confirmed", registrationRequired: "Not confirmed" },
  { url: "https://www.fyple.biz/", websiteName: "Fyple Australia", listingType: "Australian business listings", pricingType: "Free add-business option", registrationRequired: "Not confirmed" },
  { url: "https://www.brownbook.net/", websiteName: "Brownbook", listingType: "International business directory with Australian listings", pricingType: "Free listing and paid enhancements", registrationRequired: "Not confirmed" },
  { url: "https://www.cybo.com/", websiteName: "Cybo", listingType: "International business directory with Australian listings", pricingType: "Free claim/listing option", registrationRequired: "Not confirmed" },
  { url: "https://www.pinkpages.com.au/", websiteName: "Pink Pages", listingType: "Australian local business directory", pricingType: "Free listings and paid advertising", registrationRequired: "Not confirmed" },
  { url: "https://www.carsales.com.au/sell-my-car/", websiteName: "carsales", listingType: "Australian vehicle classifieds", pricingType: "Paid listing packages; eligibility-based free Instant Offer also available", registrationRequired: "Yes", approvalType: "New ads manually reviewed" },
  { url: "https://www.airtasker.com/au/", websiteName: "Airtasker", listingType: "Australian services marketplace", pricingType: "Free to post a task; service fees apply to transactions", registrationRequired: "Yes" },
].map((site, index) => makeSite(site, index));

export const verifiedAustraliaClassifiedSites = suppliedAustraliaSites;

export const pendingVerificationSites = [
  { url: "https://www.justlanded.com/", websiteName: "Just Landed", reason: "Current Australian submission flow was not confirmed." },
  { url: "https://www.postmyads.com.au/", websiteName: "PostMyAds Australia", reason: "Current site and Australian listing flow were not confirmed." },
  { url: "http://gopost.com.au/", websiteName: "GoPost", reason: "The homepage could not be reached reliably; visible listing freshness was unclear." },
  { url: "https://www.adpost.com/", websiteName: "Adpost", reason: "The supplied homepage and Australian posting path could not be confirmed through the available checks." },
].map((site, index) => ({ ...site, id: `pending-${index + 1}`, serialNumber: index + 1, month: "Jan-26", listingType: "Pending verification", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "pending", verificationDate: checkedOn }));

export const unavailableSites = [
  { id: "editor-pick-unavailable-1", serialNumber: 1, url: suppliedEditorPickUrls[0], websiteName: "FreeAdsTime", month: "Dec-25", listingType: "Supplied sponsor entry", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "unavailable", verificationDate: checkedOn, verificationNote: "Current domain information reports the site as inactive; the URL did not load." },
  { id: "unavailable-1", serialNumber: 1, url: "http://www.aufreeads.com/", websiteName: "AUFreeAds", month: "Jan-26", listingType: "Unavailable", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "unavailable", verificationDate: checkedOn, verificationNote: "The URL did not load; current sources also report that the site no longer loads." },
  { id: "irrelevant-chaosads", serialNumber: 2, url: "https://www.chaosads.com/", websiteName: "ChaosAds", month: "Jan-26", listingType: "Not Australia-focused", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "irrelevant", verificationDate: checkedOn },
  { id: "irrelevant-craigslist", serialNumber: 3, url: "https://craigslist.org", websiteName: "Craigslist", month: "Jan-26", listingType: "Global classifieds; supplied homepage redirected to India", pricingType: "Not confirmed", registrationRequired: "Not confirmed", verificationStatus: "irrelevant", verificationDate: checkedOn },
];
