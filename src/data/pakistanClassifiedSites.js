export const verifiedClassifiedSites = [
  {
    "id": "pk-www.olx.com.pk",
    "url": "https://www.olx.com.pk/",
    "websiteName": "olx.com.pk",
    "category": "General classifieds and marketplace",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 1
  },
  {
    "id": "pk-onlineads.pk",
    "url": "https://onlineads.pk/",
    "websiteName": "onlineads.pk",
    "category": "General Pakistan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 2
  },
  {
    "id": "pk-pk.global-free-classified-ads.com",
    "url": "https://pk.global-free-classified-ads.com/",
    "websiteName": "pk.global-free-classified-ads.com",
    "category": "General Pakistan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 3
  },
  {
    "id": "pk-www.pk.locanto.asia",
    "url": "https://www.pk.locanto.asia/",
    "websiteName": "pk.locanto.asia",
    "category": "General Pakistan classifieds",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Platform review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 4
  },
  {
    "id": "pk-www.punjabads.pk",
    "url": "https://www.punjabads.pk/",
    "websiteName": "punjabads.pk",
    "category": "Pakistan local classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 5
  },
  {
    "id": "pk-www.pakprobiz.com",
    "url": "https://www.pakprobiz.com/",
    "websiteName": "pakprobiz.com",
    "category": "Pakistan classifieds and business listings",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 6
  },
  {
    "id": "pk-www.chaosads.pk",
    "url": "https://www.chaosads.pk/",
    "websiteName": "chaosads.pk",
    "category": "General Pakistan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 7
  },
  {
    "id": "pk-www.pakclassified.com",
    "url": "https://www.pakclassified.com/",
    "websiteName": "pakclassified.com",
    "category": "General Pakistan classifieds",
    "submissionType": "Free",
    "registrationRequired": "Yes",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Jan-26",
    "serialNumber": 8
  },
  {
    "id": "pk-www.pakwheels.com",
    "url": "https://www.pakwheels.com/",
    "websiteName": "pakwheels.com",
    "category": "Vehicles and automobiles",
    "submissionType": "Free and Paid",
    "registrationRequired": "Yes",
    "approvalType": "Review / package options",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Dec-26",
    "serialNumber": 9
  },
  {
    "id": "pk-www.graana.com",
    "url": "https://www.graana.com/",
    "websiteName": "graana.com",
    "category": "Property and real estate",
    "submissionType": "Unknown",
    "registrationRequired": "Unknown",
    "approvalType": "Unknown",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "month": "Dec-26",
    "submissionUrl": "https://www.graana.com/edit-property/",
    "serialNumber": 10
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
