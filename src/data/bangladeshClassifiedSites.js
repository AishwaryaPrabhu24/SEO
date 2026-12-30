export const verifiedClassifiedSites = [
  {
    "id": "bangladesh-1",
    "serialNumber": 1,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Sell flow; category limits and paid promotion options",
    "url": "https://bikroy.com/",
    "websiteName": "Bikroy",
    "category": "Bangladesh general classifieds and marketplace",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-2",
    "serialNumber": 2,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Local posting flow; platform review and paid promotion may apply",
    "url": "https://www.locanto.com.bd/",
    "websiteName": "Locanto Bangladesh",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-3",
    "serialNumber": 3,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Register and Add Ad; moderation may apply",
    "url": "https://bangladesh.global-free-classified-ads.com/",
    "websiteName": "Global Free Classified Ads Bangladesh",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free"
  },
  {
    "id": "bangladesh-4",
    "serialNumber": 4,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Post an ad flow; paid membership/credit options are listed",
    "url": "https://bd.zobazo.com/",
    "websiteName": "ZoBaZo Bangladesh",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-5",
    "serialNumber": 5,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Post Your Ad flow; current pricing and review details unclear",
    "url": "https://bdokan.com/",
    "websiteName": "bDokan",
    "category": "Bangladesh marketplace and classifieds",
    "submissionType": "Unknown"
  },
  {
    "id": "bangladesh-6",
    "serialNumber": 6,
    "month": "Jan-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Place an Ad flow; category and subscription terms may vary",
    "url": "https://www.expatriates.com/classifieds/bangladesh/",
    "websiteName": "Expatriates Bangladesh",
    "category": "Bangladesh expat classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-8",
    "serialNumber": 7,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Standard ad free; paid featured options; policy review",
    "url": "https://www.clickbd.com/classifieds/",
    "websiteName": "ClickBD Classifieds",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-9",
    "serialNumber": 8,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Free account; every ad checked before publication",
    "url": "https://www.dodobazar.com/",
    "websiteName": "DoDoBazar",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-11",
    "serialNumber": 9,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Employer account, service package, and company verification",
    "url": "https://www.bdjobs.com/",
    "websiteName": "Bdjobs",
    "category": "Bangladesh jobs and recruitment",
    "submissionType": "Paid"
  },
  {
    "id": "bangladesh-12",
    "serialNumber": 10,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Free ad flow; administrator approval; optional featured ads",
    "url": "https://www.fastbikri.com/",
    "websiteName": "FastBikri",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free and Paid"
  },
  {
    "id": "bangladesh-14",
    "serialNumber": 11,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "Yes",
    "approvalType": "Mobile verification; platform rules apply",
    "url": "https://banglaposting.com/",
    "websiteName": "Bangla Posting",
    "category": "Bangladesh local classifieds",
    "submissionType": "Free"
  },
  {
    "id": "bangladesh-15",
    "serialNumber": 12,
    "month": "Dec-26",
    "verificationDate": "2026-12-29",
    "verificationStatus": "Verified",
    "registrationRequired": "No",
    "approvalType": "Country-specific posting rules; noncompliant ads rejected",
    "url": "https://bangladesh.classifiedsfree.co/bangladesh-classifieds/add/post-a-free-classified-ad",
    "websiteName": "ClassifiedsFree Bangladesh",
    "category": "Bangladesh general classifieds",
    "submissionType": "Free"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
