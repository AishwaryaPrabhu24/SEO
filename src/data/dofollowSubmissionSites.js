const verifiedDofollowSubmissionSites = [];

const reviewedDofollowPlatforms = [
  {
    id: "develif",
    serialNumber: 1,
    name: "DevElif",
    url: "https://develif.com/",
    platformType: "Free website directory submission",
    submissionType: "Free; public form or documented API; no account stated",
    linkAttributeStatus: "Not independently verified. Publisher advertises a dofollow link, but the public listing page could not be inspected.",
    month: "Dec-26",
    lastVerified: "2026-12-29",
    verificationStatus: "Submission form and API documentation verified; link attribute pending",
    registrationRequired: "No account stated",
    publishingStatus: "Publisher says successful submission is published publicly; submission was not made during this audit",
  },
];

const pendingVerificationSites = [
  { url: "https://www.mmarocks.pl", reason: "Active MMA publication links to a forum, but no general dofollow submission facility or outbound link attribute was verified." },
  { url: "https://www.rafabasa.com", reason: "Current user submission facility and link attribute not verified." },
  { url: "https://aboutpharmacistjobs.com", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://greenbusinesses.com", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://rndirectors.com", reason: "Active job board has job-posting features; no relevant general dofollow link submission was verified." },
  { url: "https://rnmanagers.com", reason: "Active job board has job-posting features; no relevant general dofollow link submission was verified." },
  { url: "https://www.totallytarget.com", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://aboutnursepractitionerjobs.com", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://ukrainaincognita.com", reason: "Content site is active, but a public submission facility and link attribute were not verified." },
  { url: "https://readyfor.jp", reason: "Crowdfunding creator pages are not treated as a general dofollow submission facility." },
  { url: "https://viajerosonline.eu", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://praca.uxlabs.pl", reason: "Active job board has job-posting features; no relevant general dofollow link submission was verified." },
  { url: "https://www.myfishingreport.com", reason: "A fishing-spot contribution tool is not a general dofollow submission facility; link attribute not verified." },
  { url: "https://ghanandwom.net", reason: "Could not independently verify a current submission facility or link attribute." },
  { url: "https://rnstaffers.com", reason: "Active job board has job-posting features; no relevant general dofollow link submission was verified." },
];

const unavailableSites = [];

export { verifiedDofollowSubmissionSites, reviewedDofollowPlatforms, pendingVerificationSites, unavailableSites };
