export const verifiedClassifiedSites = [
  {
    "id": "jordan-original-6",
    "serialNumber": 1,
    "url": "https://jordan.global-free-classified-ads.com/",
    "month": "Jan-26",
    "websiteName": "Global Free Classified Ads Jordan",
    "category": "Jordan general classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Add Ad flow; platform moderation may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "jordan-original-10",
    "serialNumber": 2,
    "url": "https://jordan.ads4me.com/",
    "month": "Jan-26",
    "websiteName": "Jordan Ads4Me",
    "category": "Jordan classifieds and local listings",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Add Listing flow with country-specific categories",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
