const verificationDate = "2026-12-28";

const makeSite = (serialNumber, url, details) => ({
  id: `press-release-${serialNumber}-${new URL(url).hostname}`,
  serialNumber,
  url,
  month: "Jan-26",
  platformType: details.platformType,
  submissionUrl: details.submissionUrl || null,
  pricingType: details.pricingType,
  approvalType: details.approvalType,
  registrationRequired: details.registrationRequired,
  verificationStatus: "Verified from current official service or submission information",
  verificationDate,
});

export const editorPickSites = [{
  id: "editor-pick-zimtro",
  serialNumber: 1,
  url: "https://zimtro.com/",
  month: "Dec-25",
  platformType: "Supplied sponsor listing; active classified marketplace, not a press release service",
  submissionUrl: null,
  pricingType: "Sponsor terms not assessed",
  approvalType: "Not applicable to press release submission",
  registrationRequired: "Not assessed",
  verificationStatus: "Homepage reachable; verified as a classified marketplace, not a press release platform",
  entrySource: "Supplied editor-pick URL",
  verificationDate,
}, ...[
  ["locanto", "https://www.locanto.com/", "Local classifieds marketplace; official site and posting guidance verified"],
  ["gumtree", "https://www.gumtree.com/", "UK classifieds marketplace; current homepage and posting instructions verified"],
  ["oodle", "https://www.oodle.com/", "Classified listings marketplace; current official FAQ confirms user posting"],
  ["craigslist", "https://www.craigslist.org/", "Regional classifieds marketplace; official posting flow verified"],
  ["olx-india", "https://www.olx.in/", "India classifieds marketplace; current homepage and post-ad flow verified"],
  ["quikr", "https://www.quikr.com/", "India classifieds marketplace; current homepage and free-ad flow verified"],
  ["click-in", "https://www.click.in/", "India classifieds marketplace; official listing page and post-ad option verified"],
  ["offerup", "https://offerup.com/", "US local marketplace; current official listing instructions verified"],
  ["kijiji", "https://www.kijiji.ca/", "Canada classifieds marketplace; current official Kijiji posting guide verified"],
].map(([id, url, platformType], index) => ({
  id: `editor-pick-added-${id}`,
  serialNumber: index + 2,
  url,
  month: "Dec-26",
  platformType,
  submissionUrl: null,
  pricingType: "Marketplace listing terms vary by category and location",
  approvalType: "Platform rules apply; exact approval timing varies",
  registrationRequired: "Varies by platform",
  verificationStatus: "Verified from current site content or official posting guidance; sponsor status not claimed",
  entrySource: "Additional verified listing",
  verificationDate,
}))];
export const premiumSponsorSites = [
  ["https://www.adsthumb.com/", "Active classified ads marketplace"],
  ["https://voimeet.com/", "Active online meeting software"],
  ["https://www.adniro.com/", "Active classified ads marketplace"],
  ["https://animead.com/", "Active classified ads marketplace"],
  ["https://www.adquickly.com/", "Active India classifieds marketplace"],
  ["https://www.spotmybusiness.com/", "Active business listing and investment platform"],
  ["https://adkii.com/", "Active classified ads marketplace"],
].map(([url, platformType], index) => ({
  id: `premium-sponsor-${index + 1}`,
  serialNumber: index + 1,
  url,
  listingType: "Premium Sponsored",
  platformType,
  verificationStatus: "Homepage reachable; not verified as a press release platform",
  verificationDate,
}));

export const verifiedFreePressReleaseSites = [
  makeSite(1, "https://www.prlog.org/", { platformType: "Online press release publishing and distribution", submissionUrl: "https://www.prlog.org/pub/", pricingType: "Free; optional paid package", approvalType: "Platform review; same-day release is typical", registrationRequired: "Yes, free account", }),
  makeSite(2, "https://www.pressbox.com/", { platformType: "Press release publishing; optional reach services", submissionUrl: "https://pressbox.com/press-releases/submit", pricingType: "Free publishing; optional paid reach", approvalType: "Automated quality and abuse checks; media email verification", registrationRequired: "Submission form; account requirement not stated", }),
  makeSite(3, "https://www.1888pressrelease.com/", { platformType: "Press release submission and distribution", submissionUrl: "https://secure.1888pressrelease.com/login.html", pricingType: "Free and paid tiers", approvalType: "Timing depends on selected plan; specific review step not confirmed", registrationRequired: "Yes", }),
  makeSite(4, "https://www.prbd.net/", { platformType: "Free press release publishing", submissionUrl: "https://www.prbd.net/", pricingType: "Free (as stated on platform)", approvalType: "Terms and timing not clearly stated", registrationRequired: "Submission route available; account terms not clear", }),
  makeSite(5, "https://express-press-release.net/", { platformType: "Press release submission and distribution", submissionUrl: "https://express-press-release.net/free", pricingType: "Free basic eligibility option; paid packages also offered", approvalType: "Eligibility and editorial review; paid workflow states up to 24 hours", registrationRequired: "Submission process; account terms not established", }),
];

export const verifiedPaidPressReleaseSites = [
  makeSite(6, "https://www.24-7pressrelease.com/", { platformType: "Press release publishing and distribution", submissionUrl: "https://www.24-7pressrelease.com/pricing", pricingType: "Paid; website-only posting and distribution tiers", approvalType: "Editorial workflow; standard distribution timing varies by plan", registrationRequired: "Yes", }),
  makeSite(7, "https://www.prnewswire.com/", { platformType: "Professional press release distribution", submissionUrl: "https://www.prnewswire.com/account/online-account-form/", pricingType: "Paid; quote based on release and distribution options", approvalType: "Editorial proofreading and review", registrationRequired: "Account and organization onboarding", }),
  makeSite(8, "https://www.prfire.co.uk/", { platformType: "Press release distribution and media placement", submissionUrl: "https://dashboard.prfire.co.uk/press_releases/build/plan", pricingType: "Paid; packages shown from £95 + VAT", approvalType: "Team reviews content; same-day distribution may apply to eligible orders", registrationRequired: "Yes", }),
  makeSite(9, "https://www.prurgent.com/", { platformType: "Press release publishing and distribution", submissionUrl: "https://www.prurgent.com/submit.php", pricingType: "Paid; plans shown from $5", approvalType: "Editorial review; stated express review within 24 hours", registrationRequired: "Yes", }),
  makeSite(10, "https://www.prweb.com/", { platformType: "Press release distribution", submissionUrl: "https://www.prweb.com/pricing/compare-packages/", pricingType: "Paid; packages shown from $120 per release", approvalType: "Editorial review; standard turnaround stated as 24 hours on business days", registrationRequired: "Free account, then select a paid package", }),
  makeSite(11, "https://www.prwires.com/", { platformType: "Press release submission and distribution", submissionUrl: "https://www.prwires.com/", pricingType: "Paid distribution packages", approvalType: "Editorial guidelines and review apply", registrationRequired: "Account and billing setup stated in submission guidance", }),
  makeSite(12, "https://www.24newswire.com/", { platformType: "Press release distribution service", submissionUrl: "https://www.24newswire.com/pricing/", pricingType: "Paid packages shown from $25", approvalType: "Turnaround depends on selected package; specific review process not stated", registrationRequired: "Order flow; exact account requirement not stated", }),
  makeSite(13, "https://www.forpressrelease.com/", { platformType: "India-based press release writing and distribution service", submissionUrl: "https://www.forpressrelease.com/pre-services", pricingType: "Paid; distribution price published as Rs. 8,500 / US $100", approvalType: "Draft is sent to client for approval before distribution", registrationRequired: "Contact/order service; self-serve account requirement not stated", }),
];

export const editorialApprovalSites = [
  verifiedFreePressReleaseSites[4], verifiedPaidPressReleaseSites[0],
  verifiedPaidPressReleaseSites[1], verifiedPaidPressReleaseSites[2],
  verifiedPaidPressReleaseSites[3], verifiedPaidPressReleaseSites[4],
  verifiedPaidPressReleaseSites[5],
];

export const pendingVerificationSites = [
  { id: "pending-realtimepressrelease", serialNumber: 6, url: "https://realtimepressrelease.com/", month: "Jan-26", platformType: "Unconfirmed", submissionUrl: null, pricingType: "Unconfirmed", approvalType: "Unconfirmed", registrationRequired: "Unconfirmed", verificationStatus: "Could not confirm a current public submission flow", verificationDate },
  { id: "pending-prsync", serialNumber: 11, url: "http://prsync.com/", month: "Jan-26", platformType: "Unconfirmed", submissionUrl: null, pricingType: "Unconfirmed", approvalType: "Unconfirmed", registrationRequired: "Unconfirmed", verificationStatus: "Could not confirm a current public submission flow or current terms", verificationDate },
];
export const pendingSponsorVerificationSites = [
  "https://www.freeadstime.org/", "https://www.yookalo.com/", "https://www.findermaster.com/", "https://www.wallclassifieds.com/", "https://www.classifiedsfactor.com/", "https://www.h1ad.com/", "https://www.advertiseera.com/", "https://www.rectanglead.com", "https://ads.shopolop.com", "https://ad.ologames.com", "https://ads.digitalmarketinghints.com", "https://blog.shopolop.com", "https://www.ologames.com", "https://blog.freeadstime.org", "https://blog.yookalo.com/", "https://articles.h1ad.com", "https://story.wallclassifieds.com", "https://article.classifiedsfactor.com", "https://blogs.findermaster.com/", "https://article.advertiseera.com/", "https://www.howcube.com/", "https://www.bloggersroad.com",
].map((url, index) => ({
  id: `pending-editor-sponsor-${index + 1}`,
  serialNumber: index + 1,
  url,
  verificationStatus: "Could not confirm with the available page check; excluded from published links",
  verificationDate,
}));

export const unavailableSites = [];

export const allVerifiedPressReleaseSites = [
  ...verifiedFreePressReleaseSites,
  ...verifiedPaidPressReleaseSites,
].map((site, index) => ({ ...site, serialNumber: index + 1 }));
