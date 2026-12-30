const verificationDate = "2026-12-28";

const editorPickUrls = [
  "https://www.freeadstime.org/",
  "https://www.yookalo.com/",
  "https://www.findermaster.com/",
  "https://www.wallclassifieds.com/",
  "https://www.classifiedsfactor.com/",
  "https://www.h1ad.com/",
  "https://www.advertiseera.com/",
  "https://www.rectanglead.com",
  "https://ads.shopolop.com",
  "https://ad.ologames.com",
  "https://ads.digitalmarketinghints.com",
  "https://blog.shopolop.com",
  "https://www.ologames.com",
  "https://blog.freeadstime.org",
  "https://blog.yookalo.com/",
  "https://articles.h1ad.com",
  "https://story.wallclassifieds.com",
  "https://article.classifiedsfactor.com",
  "https://blogs.findermaster.com/",
  "https://article.advertiseera.com/",
  "https://www.howcube.com/",
  "https://www.bloggersroad.com",
  "https://zimtro.com/",
];

export const editorPickSites = editorPickUrls.map((url, index) => ({
  id: `instant-editor-pick-${index + 1}`,
  serialNumber: index + 1,
  url,
  month: "Dec-25",
  listingType: "Editor's Pick Sponsor Listing",
  verificationStatus: "Supplied editor pick; instant approval not assessed",
}));

export const premiumSponsorSites = [
  "https://www.adsthumb.com/",
  "https://voimeet.com/",
  "https://www.adniro.com/",
  "https://animead.com/",
  "https://www.adquickly.com/",
  "https://www.spotmybusiness.com/",
  "https://adkii.com/",
].map((url, index) => ({
  id: `instant-premium-${index + 1}`,
  serialNumber: index + 1,
  url,
  listingType: "Premium Sponsored",
  verificationStatus: "Supplied sponsor listing; instant approval not assessed",
}));

// These two directories document automated checks followed by immediate
// publication for eligible submissions. Their terms/conditions are shown per site.
export const verifiedInstantApprovalSites = [
  {
    id: "instant-meweblink",
    serialNumber: 1,
    url: "https://meweblink.com/",
    submissionUrl: "https://meweblink.com/submit/",
    month: "Checked Dec-28-2026",
    submissionType: "Free",
    approvalType: "Automatic after eligibility checks",
    registrationRequired: "No account stated",
    verificationStatus: "Automatic publication stated by directory",
    verificationDate,
  },
  {
    id: "instant-neeed",
    serialNumber: 2,
    url: "https://neeed.directory/",
    submissionUrl: "https://neeed.directory/submit",
    month: "Checked Dec-28-2026",
    submissionType: "Free with required badge; paid Premium option also available",
    approvalType: "Automatic check; live after badge verification",
    registrationRequired: "Yes (sign-in required)",
    verificationStatus: "Immediate publication stated; free listing is conditional",
    verificationDate,
  },
];

// Reachability is confirmed, but the submission state or approval timing does
// not meet the evidence threshold for the verified instant-approval table.
export const reachableButUnconfirmedSites = [
  {
    id: "instant-sublimelink",
    url: "https://www.sublimelink.org/",
    submissionUrl: "https://www.sublimelink.org/submit.php",
    month: "Jan-26",
    submissionType: "Free directory; current terms not confirmed",
    approvalType: "Not confirmed",
    registrationRequired: "Not confirmed",
    verificationStatus: "Reachable; approval timing not confirmed",
    reason: "The directory and Add Site link are present, but the current submission flow could not be inspected.",
  },
  {
    id: "instant-populardirectory",
    url: "https://www.populardirectory.biz/",
    submissionUrl: "https://www.populardirectory.biz/submit",
    month: "Jan-26",
    submissionType: "Submission currently closed",
    approvalType: "Not available while submissions are closed",
    registrationRequired: "Not confirmed",
    verificationStatus: "Reachable; submissions closed during check",
    reason: "Its current submission page says link submissions are closed and may return later.",
  },
  {
    id: "instant-zearches",
    url: "https://zearches.com/",
    submissionUrl: "https://zearches.com/",
    month: "Checked Dec-28-2026",
    submissionType: "Free",
    approvalType: "Automatic screening; publication timing not explicit",
    registrationRequired: "Not stated on the inspected submission page",
    verificationStatus: "Reachable; immediate publication not confirmed",
    reason: "Its site documents automatic screening and accepted listings, but does not clearly state that accepted listings publish immediately without further review.",
  },
  {
    id: "instant-azn8",
    url: "https://azn8.com/",
    submissionUrl: "https://azn8.com/submit",
    month: "Checked Dec-28-2026",
    submissionType: "Free",
    approvalType: "Live in minutes stated; submission flow not inspected",
    registrationRequired: "Not confirmed",
    verificationStatus: "Reachable; form could not be inspected",
    reason: "The homepage describes listings as live in minutes, but the actual submission form was not accessible to confirm its publication process.",
  },
];

export const manualApprovalSites = [];

export const paidDirectorySites = [
  {
    id: "instant-neeed-paid",
    url: "https://neeed.directory/",
    submissionUrl: "https://neeed.directory/submit",
    month: "Checked Dec-28-2026",
    submissionType: "Premium listing: $29 one-time (site price shown during check)",
    approvalType: "Automatic check; premium publication timing not separately stated",
    registrationRequired: "Yes (sign-in required)",
    verificationStatus: "Paid option confirmed; not counted separately in verified site total",
    verificationDate,
  },
];

// Other supplied URLs were checked individually. The values below distinguish
// automated challenge pages from sites the external browser could not confirm.
export const pendingVerificationSites = [
  ["businessfreedirectory", "http://www.businessfreedirectory.biz/", "Bot verification challenge; current submission and approval process not inspectable."],
  ["targetlink", "http://www.targetlink.biz/", "Bot verification challenge; current submission and approval process not inspectable."],
  ["efdir", "http://www.efdir.com/", "Bot verification challenge; current submission and approval process not inspectable."],
  ["piratedirectory", "http://www.piratedirectory.org/", "Bot verification challenge; current submission and approval process not inspectable."],
  ["relevantdirectories", "http://www.relevantdirectories.com/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["asklink", "http://www.asklink.org/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["fire-directory", "https://www.fire-directory.com/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["hotlinks", "http://www.hotlinks.biz/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["angelsdirectory", "https://www.angelsdirectory.com/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["ifidir", "http://www.ifidir.com/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["relateddirectory", "http://www.relateddirectory.org/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["relevantdirectory", "http://www.relevantdirectory.biz/", "External check could not load the site; this does not establish that it is permanently unavailable."],
  ["directory10", "https://www.directory10.biz/", "External check could not load the site; this does not establish that it is permanently unavailable."],
].map(([id, url, reason]) => ({
  id: `instant-pending-${id}`,
  url,
  submissionUrl: null,
  month: "Jan-26",
  submissionType: "Not confirmed",
  approvalType: "Not confirmed",
  registrationRequired: "Not confirmed",
  verificationStatus: "Unable to confirm through current external check",
  verificationDate,
  reason,
}));
