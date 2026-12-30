export const verifiedClassifiedSites = [
  {
    "id": "no-reg-freead1.net",
    "serialNumber": 1,
    "websiteName": "freead1.net",
    "url": "https://freead1.net/",
    "month": "Jan-26",
    "category": "General classifieds; country selection includes India",
    "registrationRequired": "No",
    "emailPhoneVerification": "Email field required; confirmation not confirmed",
    "submissionType": "Free",
    "approvalType": "Approval not confirmed",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "submissionUrl": "https://freead1.net/post-free-ad"
  },
  {
    "id": "no-reg-findads.co",
    "serialNumber": 2,
    "websiteName": "findads.co",
    "url": "https://findads.co/",
    "month": "Dec-26",
    "category": "India general classifieds",
    "registrationRequired": "No account; phone OTP",
    "emailPhoneVerification": "Phone OTP required",
    "submissionType": "Free and Paid",
    "approvalType": "Manual review",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "submissionUrl": "https://findads.co/post-ad"
  },
  {
    "id": "no-reg-turnadsonline.com",
    "serialNumber": 3,
    "websiteName": "turnadsonline.com",
    "url": "https://turnadsonline.com/",
    "month": "Dec-26",
    "category": "International general classifieds; India selectable",
    "registrationRequired": "No",
    "emailPhoneVerification": "Not stated",
    "submissionType": "Free",
    "approvalType": "Approval timing not independently confirmed",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "submissionUrl": "https://turnadsonline.com/post.php"
  },
  {
    "id": "no-reg-www.postfreeads.us",
    "serialNumber": 4,
    "websiteName": "postfreeads.us",
    "url": "https://www.postfreeads.us/",
    "month": "Dec-26",
    "category": "United States classifieds",
    "registrationRequired": "No",
    "emailPhoneVerification": "Not stated",
    "submissionType": "Free",
    "approvalType": "Review not confirmed",
    "verificationStatus": "Verified",
    "verificationDate": "2026-12-29",
    "submissionUrl": "https://www.postfreeads.us/submit-listing/"
  }
];

export const generalClassifiedSites = verifiedClassifiedSites.filter((site) => /classified|marketplace|listing/i.test(site.category ?? ""));
export const paidClassifiedSites = verifiedClassifiedSites.filter((site) => /paid/i.test(site.submissionType ?? ""));
export const pendingVerificationSites = [];
export const unavailableSites = [];
