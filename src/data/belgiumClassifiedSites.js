export const verifiedClassifiedSites = [
  {
    "id": "belgium-1",
    "serialNumber": 1,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Belgium-specific POST AD flow; review rules apply",
    "url": "https://www.classi4u.com/",
    "websiteName": "Classi4U",
    "category": "Belgium general classifieds",
    "submissionType": "Free"
  },
  {
    "id": "belgium-2",
    "serialNumber": 2,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "No",
    "approvalType": "Belgium country/city selection and free post flow",
    "url": "https://www.euroclassifiedads.com/",
    "websiteName": "Euro Classified Ads",
    "category": "Belgium and European classifieds",
    "submissionType": "Free"
  },
  {
    "id": "belgium-3",
    "serialNumber": 3,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Belgium-specific Create your ad flow; terms vary",
    "url": "https://www.expat.com/",
    "websiteName": "Expat.com",
    "category": "Belgium community classifieds",
    "submissionType": "Unknown"
  },
  {
    "id": "belgium-4",
    "serialNumber": 4,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Free Place an Ad flow; platform rules apply",
    "url": "https://www.expatriates.com/",
    "websiteName": "Expatriates.com",
    "category": "Belgium expat classifieds",
    "submissionType": "Free"
  },
  {
    "id": "belgium-5",
    "serialNumber": 5,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Belgium area and Create classified ad flow",
    "url": "https://www.aaafreeads.com/",
    "websiteName": "AAA Free Ads",
    "category": "Belgium general classifieds",
    "submissionType": "Free"
  },
  {
    "id": "belgium-6",
    "serialNumber": 6,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Local post listing flow; platform review may apply",
    "url": "https://www.locanto.be/",
    "websiteName": "Locanto Belgium",
    "category": "Belgium general classifieds",
    "submissionType": "Free"
  },
  {
    "id": "belgium-7",
    "serialNumber": 7,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Place an ad flow; paid visibility options may apply",
    "url": "https://www.2ememain.be/",
    "websiteName": "2ememain",
    "category": "Belgium buy-and-sell marketplace",
    "submissionType": "Free and Paid"
  },
  {
    "id": "belgium-8",
    "serialNumber": 8,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Owner/agent property classified; paid listing packs and eligibility terms",
    "url": "https://www.immoweb.be/",
    "websiteName": "Immoweb",
    "category": "Belgium property classifieds",
    "submissionType": "Paid"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
