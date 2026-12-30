export const verifiedClassifiedSites = [
  {
    "id": "lk-adsme.lk",
    "url": "https://adsme.lk/",
    "websiteName": "adsme.lk",
    "category": "General Sri Lankan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 1
  },
  {
    "id": "lk-www.lankapropertyweb.com",
    "url": "https://www.lankapropertyweb.com/",
    "websiteName": "lankapropertyweb.com",
    "category": "Property and real estate",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 2
  },
  {
    "id": "lk-www.coin.lk",
    "url": "https://www.coin.lk/",
    "websiteName": "coin.lk",
    "category": "Sri Lankan marketplace and classifieds",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 3
  },
  {
    "id": "lk-jacktree.lk",
    "url": "https://jacktree.lk/",
    "websiteName": "jacktree.lk",
    "category": "General Sri Lankan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 4
  },
  {
    "id": "lk-www.siplanka.com",
    "url": "https://www.siplanka.com/",
    "websiteName": "siplanka.com",
    "category": "Education-focused Sri Lankan classifieds",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 5
  },
  {
    "id": "lk-ikman.lk",
    "url": "https://ikman.lk/",
    "websiteName": "ikman.lk",
    "category": "Sri Lankan buy-and-sell marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Review / paid boosts",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Dec-26",
    "submissionUrl": "https://ikman.lk/en/post-ad",
    "serialNumber": 6
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
