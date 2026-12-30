export const verifiedClassifiedSites = [
  {
    "id": "th-www.th.locanto.asia",
    "serialNumber": 1,
    "url": "https://www.th.locanto.asia/",
    "websiteName": "th.locanto.asia",
    "month": "Jan-26",
    "country": "Thailand",
    "category": "General Thailand classifieds",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Thailand-branded categories include sales, jobs, property, services, and vehicles."
  },
  {
    "id": "th-www.bahtsold.com",
    "serialNumber": 2,
    "url": "https://www.bahtsold.com/",
    "websiteName": "bahtsold.com",
    "month": "Jan-26",
    "country": "Thailand",
    "category": "Thailand marketplace: property, vehicles, jobs, and services",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Thailand listings are active; the platform states that posting is free and charges no selling commission."
  },
  {
    "id": "th-farangmart.co.th",
    "serialNumber": 3,
    "url": "https://farangmart.co.th/",
    "websiteName": "farangmart.co.th",
    "month": "Jan-26",
    "country": "Thailand",
    "category": "Thailand marketplace and classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Page advertises free classifieds across Thailand and a Post a Free Ad control."
  },
  {
    "id": "th-marketplacethailand.com",
    "serialNumber": 4,
    "url": "https://marketplacethailand.com/",
    "websiteName": "marketplacethailand.com",
    "month": "Jan-26",
    "country": "Thailand",
    "category": "Thailand buy-and-sell marketplace",
    "postingType": "Unknown",
    "submissionType": "Unknown",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Thailand marketplace has categories and a Post Ad action."
  },
  {
    "id": "th-www.kaidee.com",
    "serialNumber": 5,
    "url": "https://www.kaidee.com/",
    "websiteName": "kaidee.com",
    "month": "Dec-26",
    "country": "Thailand",
    "category": "Thai buy-and-sell marketplace",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes; Thai mobile number or KYC verification",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Kaidee's official help describes seller registration and verified phone/KYC before posting."
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
