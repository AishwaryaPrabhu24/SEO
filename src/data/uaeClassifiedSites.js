export const verifiedClassifiedSites = [
  {
    "id": "ae-www.locanto.ae",
    "serialNumber": 1,
    "url": "https://www.locanto.ae/",
    "websiteName": "locanto.ae",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "General UAE classifieds",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "UAE-specific categories include sales, jobs, property, services, and vehicles."
  },
  {
    "id": "ae-ae.global-free-classified-ads.com",
    "serialNumber": 2,
    "url": "https://ae.global-free-classified-ads.com/",
    "websiteName": "ae.global-free-classified-ads.com",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "General UAE classifieds",
    "postingType": "Free",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "UAE page exposes Add Ad."
  },
  {
    "id": "ae-www.dubaifreeclassified.com",
    "serialNumber": 3,
    "url": "https://www.dubaifreeclassified.com/",
    "websiteName": "dubaifreeclassified.com",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "Dubai classifieds and marketplace",
    "postingType": "Free (as advertised)",
    "submissionType": "Free (as advertised)",
    "registrationRequired": "No sign-up fee; account requirement not otherwise confirmed",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Dubai page advertises Post a Free Ad and local listings."
  },
  {
    "id": "ae-uae.dubizzle.com",
    "serialNumber": 4,
    "url": "https://uae.dubizzle.com/",
    "websiteName": "uae.dubizzle.com",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "UAE classifieds and marketplace",
    "postingType": "Free and Paid",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review; help material describes publication within 24 hours",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "UAE-specific classifieds service; supplied Dubai subdomain is retained in original checks."
  },
  {
    "id": "ae-buzzon.khaleejtimes.com",
    "serialNumber": 5,
    "url": "https://buzzon.khaleejtimes.com/",
    "websiteName": "buzzon.khaleejtimes.com",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "UAE classifieds and marketplace",
    "postingType": "Free to post (as advertised)",
    "submissionType": "Free to post (as advertised)",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "Page exposes Post Ad and UAE categories including jobs, motors, real estate, and services."
  },
  {
    "id": "ae-ae.indeed.com",
    "serialNumber": 6,
    "url": "https://ae.indeed.com/",
    "websiteName": "ae.indeed.com",
    "month": "Jan-26",
    "country": "United Arab Emirates",
    "category": "Jobs and recruitment platform (niche; not general classifieds)",
    "postingType": "Unknown",
    "submissionType": "Unknown",
    "registrationRequired": "Yes; employer account",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "notes": "UAE job search and employer post-job action confirmed; retained as a niche job platform only."
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];

