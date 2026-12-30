export const verifiedClassifiedSites = [
  {
    "id": "norway-original-7",
    "serialNumber": 1,
    "url": "https://www.expat.com/en/classifieds/europe/norway/",
    "month": "Jan-26",
    "websiteName": "Expat.com Norway",
    "category": "Norway expat classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Create your ad; account and platform rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "norway-original-12",
    "serialNumber": 2,
    "url": "https://www.aaafreeads.com/",
    "month": "Jan-26",
    "websiteName": "AAAFreeAds Norway",
    "category": "Norway general classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Create classified ad; Norway is an explicit location option",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "norway-extra-1",
    "serialNumber": 3,
    "url": "https://www.finn.no/",
    "month": "Dec-26",
    "websiteName": "FINN.no",
    "category": "Norway marketplace, jobs, vehicles, and property",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Account required; posts enter ad control; some private listings are free and paid options apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "norway-extra-2",
    "serialNumber": 4,
    "url": "https://tise.com/",
    "month": "Dec-26",
    "websiteName": "Tise",
    "category": "Norway consumer marketplace",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "User marketplace listings; fees depend on current service terms",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "norway-extra-3",
    "serialNumber": 5,
    "url": "https://hybel.no/",
    "month": "Dec-26",
    "websiteName": "Hybel.no",
    "category": "Norway housing and rental listings",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Create housing advertisement; platform terms and possible fees apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
