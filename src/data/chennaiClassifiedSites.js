export const verifiedClassifiedSites = [
  {
    "id": "chennai-original-1",
    "serialNumber": 1,
    "url": "https://www.olx.in/",
    "month": "Jan-26",
    "websiteName": "OLX India",
    "category": "General Chennai classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Location-based Post Ad; category and policy review can apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-original-3",
    "serialNumber": 2,
    "url": "https://www.quikr.com/",
    "month": "Jan-26",
    "websiteName": "Quikr",
    "category": "General Chennai classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Post Free Ad; platform moderation and paid promotion may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-original-4",
    "serialNumber": 3,
    "url": "https://www.clickindia.com/",
    "month": "Jan-26",
    "websiteName": "ClickIndia",
    "category": "General Chennai classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Chennai local listing and post-requirement flow; moderation details not confirmed",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-original-6",
    "serialNumber": 4,
    "url": "https://www.locanto.org/",
    "month": "Jan-26",
    "websiteName": "Locanto India",
    "category": "General Chennai classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Local free-ad flow; paid upgrades may be available",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-original-12",
    "serialNumber": 5,
    "url": "https://www.bigadda.in/",
    "month": "Jan-26",
    "websiteName": "BigAdda",
    "category": "General Chennai classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "City-specific classifieds; platform rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-original-15",
    "serialNumber": 6,
    "url": "https://www.indianyellowpages.com/",
    "month": "Jan-26",
    "websiteName": "IndianYellowPages",
    "category": "Chennai business listings",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Business directory offers free listing and paid options",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-extra-1",
    "serialNumber": 7,
    "url": "https://www.eclassifieds4u.com/chennai",
    "month": "Dec-26",
    "websiteName": "eClassifieds4U Chennai",
    "category": "Chennai general classifieds",
    "submissionType": "Free",
    "registrationRequired": "No",
    "approvalType": "Free post; guests activate by email, registered users are activated immediately",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-extra-3",
    "serialNumber": 8,
    "url": "https://www.secondhandbazaar.in/chennai",
    "month": "Dec-26",
    "websiteName": "SecondHandBazaar Chennai",
    "category": "Chennai buy and sell",
    "submissionType": "Free",
    "registrationRequired": "No",
    "approvalType": "Guest posting with email verification; site says listings run 30 days",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "chennai-extra-4",
    "serialNumber": 9,
    "url": "https://chennaifreeadz.com/",
    "month": "Dec-26",
    "websiteName": "ChennaiFreeAdz",
    "category": "Chennai local classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Site advertises instant posting; account requirement not confirmed",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  { "id":"chennai-research-1", "serialNumber":10, "month":"Dec-26", "verificationDate":"2026-12-29", "verificationStatus":"Verified", "registrationRequired":"Yes", "approvalType":"Create free account, select city, and post; platform moderation policy applies", "url":"https://myadsindia.com/post-free-ad", "websiteName":"MyAdsIndia", "category":"Chennai buy-and-sell, property, jobs, and services", "submissionType":"Free" },
  { "id":"chennai-research-2", "serialNumber":11, "month":"Dec-26", "verificationDate":"2026-12-29", "verificationStatus":"Verified", "registrationRequired":"Yes", "approvalType":"Post Ad flow; account and platform rules apply", "url":"https://india.ads4me.com/ads/create", "websiteName":"ADS4ME India", "category":"Chennai classifieds and marketplace", "submissionType":"Free" }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
