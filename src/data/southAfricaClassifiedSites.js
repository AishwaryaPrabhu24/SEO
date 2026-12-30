export const verifiedClassifiedSites = [
  {
    "id": "za-www.classads.co.za",
    "url": "https://www.classads.co.za/",
    "websiteName": "classads.co.za",
    "category": "General South African classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Moderation terms vary",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 1
  },
  {
    "id": "za-www.adsafrica.co.za",
    "url": "https://www.adsafrica.co.za/",
    "websiteName": "adsafrica.co.za",
    "category": "General South African classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 2
  },
  {
    "id": "za-www.booc.co.za",
    "url": "https://www.booc.co.za/",
    "websiteName": "booc.co.za",
    "category": "General South African classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Manual moderation",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 3
  },
  {
    "id": "za-www.publicads.co.za",
    "url": "https://www.publicads.co.za/",
    "websiteName": "publicads.co.za",
    "category": "Local South African classifieds",
    "submissionType": "Free",
    "registrationRequired": "No",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 4
  },
  {
    "id": "za-www.gumtree.co.za",
    "url": "https://www.gumtree.co.za/",
    "websiteName": "gumtree.co.za",
    "category": "General classifieds and marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 5
  },
  {
    "id": "za-za.global-free-classified-ads.com",
    "url": "https://za.global-free-classified-ads.com/",
    "websiteName": "za.global-free-classified-ads.com",
    "category": "General South African classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 6
  },
  {
    "id": "za-www.locanto.co.za",
    "url": "https://www.locanto.co.za/",
    "websiteName": "locanto.co.za",
    "category": "General South African classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 7
  },
  {
    "id": "za-www.e-classified.co.za",
    "url": "https://www.e-classified.co.za/",
    "websiteName": "e-classified.co.za",
    "category": "South African classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Dec-26",
    "serialNumber": 8
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
