const verifiedWikiSubmissionSites = [
  { id: 1, serialNumber: 1, url: "https://www.wikipedia.org/", platformType: "Community encyclopedia", contributionAvailability: "Editing is available subject to project policies", registrationApproval: "Account optional for many edits; some edits restricted", contentSubmissionType: "Neutral, reliably sourced encyclopedia improvements only", verificationStatus: "Verified; not for promotional submissions", lastVerified: "Dec-26" },
  { id: 2, serialNumber: 2, url: "https://en.wikibooks.org/wiki/Main_Page", platformType: "Wikimedia educational book project", contributionAvailability: "Public collaborative editing", registrationApproval: "Account available; edits may be reviewed", contentSubmissionType: "Educational books and learning resources", verificationStatus: "Verified", lastVerified: "Dec-26" },
  { id: 3, serialNumber: 3, url: "https://en.wikiversity.org/wiki/Wikiversity:Main_Page", platformType: "Wikimedia learning community", contributionAvailability: "Public collaborative editing", registrationApproval: "Account available; edits may be reviewed", contentSubmissionType: "Learning resources and collaborative projects", verificationStatus: "Verified", lastVerified: "Dec-26" },
  { id: 4, serialNumber: 4, url: "https://en.wikisource.org/wiki/Main_Page", platformType: "Wikimedia free library", contributionAvailability: "Public collaborative editing", registrationApproval: "Account available; edits may be reviewed", contentSubmissionType: "Source texts and transcriptions", verificationStatus: "Verified", lastVerified: "Dec-26" },
  { id: 5, serialNumber: 5, url: "https://www.wikidot.com/new-site/", platformType: "Wiki hosting and community platform", contributionAvailability: "Create a new wiki site", registrationApproval: "Account required to create/manage a site", contentSubmissionType: "User-created wiki site and pages", verificationStatus: "Verified; free and paid options vary", lastVerified: "Dec-26" },
];

export { verifiedWikiSubmissionSites };
export const pendingVerificationSites = [];
export const unavailableSites = [];
