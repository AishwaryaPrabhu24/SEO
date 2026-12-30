export const verifiedClassifiedSites = [
  {
    "id": "japan-original-1",
    "serialNumber": 1,
    "url": "https://www.locanto.jp/",
    "month": "Jan-26",
    "websiteName": "Locanto Japan",
    "category": "Japan general classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Local ad flow; category limits and optional upgrades may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-3",
    "serialNumber": 2,
    "url": "http://tokyofreeads.com/",
    "month": "Jan-26",
    "websiteName": "TokyoFreeAds",
    "category": "Tokyo classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Place Free Ad flow; platform moderation may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-6",
    "serialNumber": 3,
    "url": "https://www.expatriates.com/classifieds/japan/",
    "month": "Jan-26",
    "websiteName": "Expatriates Japan",
    "category": "Japan expat classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Place an Ad flow; platform terms apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-7",
    "serialNumber": 4,
    "url": "https://ads.japaneducation.info/index.html",
    "month": "Jan-26",
    "websiteName": "Japan Education Classifieds",
    "category": "Japan education and community classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Post Free Classified Ad; review terms not stated",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-8",
    "serialNumber": 5,
    "url": "https://www.expat.com/en/classifieds/asia/japan/",
    "month": "Jan-26",
    "websiteName": "Expat.com Japan",
    "category": "Japan expat classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Create your ad; account and platform rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-11",
    "serialNumber": 6,
    "url": "https://japan.global-free-classified-ads.com/",
    "month": "Jan-26",
    "websiteName": "Global Free Classified Ads Japan",
    "category": "Japan general classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Add Ad flow; account and moderation rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-12",
    "serialNumber": 7,
    "url": "https://classifieds.co.jp/add-listing/",
    "month": "Jan-26",
    "websiteName": "Classifieds.co.jp",
    "category": "Japan classified listings",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Official add-listing form offers free or paid options",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-original-15",
    "serialNumber": 8,
    "url": "https://jp.classi4u.com/",
    "month": "Jan-26",
    "websiteName": "Classi4u Japan",
    "category": "Japan general classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Country-specific classifieds and post-ad functions; rules apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-extra-1",
    "serialNumber": 9,
    "url": "https://jmty.jp/",
    "month": "Dec-26",
    "websiteName": "Jmty",
    "category": "Japan local classifieds and marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "User listings; paid promotion options; moderation may apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-extra-2",
    "serialNumber": 10,
    "url": "https://www.tokyomono.net/about.html",
    "month": "Dec-26",
    "websiteName": "TokyoMono",
    "category": "Japan expat classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Free ads with optional paid upgrades; account required",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-extra-3",
    "serialNumber": 11,
    "url": "https://jp.mercari.com/",
    "month": "Dec-26",
    "websiteName": "Mercari Japan",
    "category": "Japan consumer marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "No listing fee; transaction fee applies on completed sales; account required",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  },
  {
    "id": "japan-extra-4",
    "serialNumber": 12,
    "url": "https://auctions.yahoo.co.jp/",
    "month": "Dec-26",
    "websiteName": "Yahoo! Auctions Japan",
    "category": "Japan auction marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Most listings have no insertion fee; completion fees and category exceptions apply",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
