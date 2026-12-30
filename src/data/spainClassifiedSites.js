export const verifiedClassifiedSites = [
  {
    "id": "es-www.locanto.es",
    "url": "https://www.locanto.es/",
    "websiteName": "locanto.es",
    "category": "General Spain classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 1
  },
  {
    "id": "es-es.global-free-classified-ads.com",
    "url": "https://es.global-free-classified-ads.com/",
    "websiteName": "es.global-free-classified-ads.com",
    "category": "General Spain classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 2
  },
  {
    "id": "es-www.wallapop.com",
    "url": "https://www.wallapop.com/",
    "websiteName": "wallapop.com",
    "category": "Spanish buy-and-sell marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 3
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
