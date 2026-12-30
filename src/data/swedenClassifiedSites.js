export const verifiedClassifiedSites = [
  {
    "id": "se-stockholm.craigslist.org",
    "serialNumber": 1,
    "url": "https://stockholm.craigslist.org/",
    "websiteName": "stockholm.craigslist.org",
    "month": "Jan-26",
    "country": "Sweden",
    "category": "General classifieds; Stockholm and Sweden",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Unknown",
    "approvalType": "Platform policies vary",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Country page includes an ad-posting control."
  },
  {
    "id": "se-sweden.global-free-classified-ads.com",
    "serialNumber": 2,
    "url": "https://sweden.global-free-classified-ads.com/",
    "websiteName": "sweden.global-free-classified-ads.com",
    "month": "Jan-26",
    "country": "Sweden",
    "category": "General Sweden classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Sweden page exposes Add Ad."
  },
  {
    "id": "se-se.classi4u.com",
    "serialNumber": 3,
    "url": "https://se.classi4u.com/",
    "websiteName": "se.classi4u.com",
    "month": "Jan-26",
    "country": "Sweden",
    "category": "General Sweden classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Canonical Sweden-specific Classi4U page; supplied global homepage links to country pages."
  },
  {
    "id": "se-www.blocket.se",
    "serialNumber": 4,
    "url": "https://www.blocket.se/torget",
    "websiteName": "blocket.se",
    "month": "Dec-26",
    "country": "Sweden",
    "category": "Swedish buy-and-sell marketplace",
    "postingType": "Free for private sellers in many categories",
    "submissionType": "Free for private sellers in many categories",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Blocket Torget supports creating listings across Sweden; vehicle fees may differ."
  },
  {
    "id": "se-www.tradera.com",
    "serialNumber": 5,
    "url": "https://www.tradera.com/",
    "websiteName": "tradera.com",
    "month": "Dec-26",
    "country": "Sweden",
    "category": "Swedish marketplace and auctions",
    "postingType": "Unknown",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Platform terms; listing becomes visible when published",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Seller listing and publish flow confirmed; applicable fees vary by format/category."
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
