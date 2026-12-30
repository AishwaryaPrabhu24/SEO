export const verifiedClassifiedSites = [
  {
    "id": "sg-www.chaosads-singapore.com",
    "url": "https://www.chaosads-singapore.com/",
    "websiteName": "chaosads-singapore.com",
    "category": "General Singapore classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 1
  },
  {
    "id": "sg-singapore.global-free-classified-ads.com",
    "url": "https://singapore.global-free-classified-ads.com/",
    "websiteName": "singapore.global-free-classified-ads.com",
    "category": "General Singapore classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 2
  },
  {
    "id": "sg-www.expatriates.com",
    "url": "https://www.expatriates.com/classifieds/singapore/",
    "websiteName": "expatriates.com",
    "category": "Singapore expatriate classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 3
  },
  {
    "id": "sg-www.globaladstorm.com",
    "url": "https://www.globaladstorm.com/c/singapore/",
    "websiteName": "globaladstorm.com",
    "category": "General Singapore classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 4
  },
  {
    "id": "sg-www.carousell.sg",
    "url": "https://www.carousell.sg/",
    "websiteName": "carousell.sg",
    "category": "Singapore buy-and-sell marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Dec-26",
    "submissionUrl": "https://www.carousell.sg/sell/",
    "serialNumber": 5
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
