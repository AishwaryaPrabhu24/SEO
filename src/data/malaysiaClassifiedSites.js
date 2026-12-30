export const verifiedClassifiedSites = [
  {
    "id": "malaysia-original-4",
    "serialNumber": 1,
    "url": "https://www.my.locanto.asia/",
    "month": "Jan-26",
    "websiteName": "Locanto Malaysia",
    "category": "Malaysia general classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Malaysia-branded local ad flow; optional paid promotion may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-original-6",
    "serialNumber": 2,
    "url": "https://www.mudah.my/",
    "month": "Jan-26",
    "websiteName": "Mudah.my",
    "category": "Malaysia marketplace and classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Private listings and paid options; ads are moderated",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-original-8",
    "serialNumber": 3,
    "url": "https://www.majalah.com/",
    "month": "Jan-26",
    "websiteName": "Majalah.com",
    "category": "Malaysia community classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Classified forum topics; account required, moderation applies",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-original-9",
    "serialNumber": 4,
    "url": "https://www.expatriates.com/classifieds/malaysia/",
    "month": "Jan-26",
    "websiteName": "Expatriates Malaysia",
    "category": "Malaysia expat classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Place an Ad flow; platform terms apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-original-11",
    "serialNumber": 5,
    "url": "https://my.global-free-classified-ads.com/",
    "month": "Jan-26",
    "websiteName": "Global Free Classified Ads Malaysia",
    "category": "Malaysia general classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Add Ad flow; registration and platform rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-extra-1",
    "serialNumber": 6,
    "url": "https://www.iproperty.com.my/",
    "month": "Dec-26",
    "websiteName": "iProperty Malaysia",
    "category": "Malaysia property listings",
    "submissionType": "Paid",
    "registrationRequired": "Yes",
    "approvalType": "Owner/agent listing flow; paid packages and account required",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "malaysia-extra-2",
    "serialNumber": 7,
    "url": "https://www.propertyguru.com.my/",
    "month": "Dec-26",
    "websiteName": "PropertyGuru Malaysia",
    "category": "Malaysia property listings",
    "submissionType": "Paid",
    "registrationRequired": "Yes",
    "approvalType": "Agent advertising and listing packages; account required",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
