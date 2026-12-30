export const verifiedClassifiedSites = [
  {
    "id": "us-www.locanto.com",
    "serialNumber": 1,
    "url": "https://www.locanto.com/",
    "websiteName": "locanto.com",
    "month": "Jan-26",
    "country": "United States",
    "category": "General United States classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "US-focused local categories and posting option."
  },
  {
    "id": "us-adsitepro.com",
    "serialNumber": 2,
    "url": "https://adsitepro.com/",
    "websiteName": "adsitepro.com",
    "month": "Jan-26",
    "country": "United States",
    "category": "United States local classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Site advertises a free local ad-posting option."
  },
  {
    "id": "us-usa.global-free-classified-ads.com",
    "serialNumber": 3,
    "url": "https://usa.global-free-classified-ads.com/",
    "websiteName": "usa.global-free-classified-ads.com",
    "month": "Jan-26",
    "country": "United States",
    "category": "General United States classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "US-specific page exposes Add Ad."
  },
  {
    "id": "us-newyork.craigslist.org",
    "serialNumber": 4,
    "url": "https://newyork.craigslist.org/",
    "websiteName": "newyork.craigslist.org",
    "month": "Jan-26",
    "country": "United States",
    "category": "General classifieds; US local market",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Unknown",
    "approvalType": "Platform policies vary",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "US city page exposes a direct post-an-ad option; supplied root URL is preserved in source checks."
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
